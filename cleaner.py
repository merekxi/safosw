import ctypes
import glob
import json
import os
import platform
import shutil
import subprocess
import sys
import time
import urllib.request
from ctypes import wintypes
from pathlib import Path

import psutil


def _get_data_dir() -> Path:
    """Store settings & stats in %LOCALAPPDATA%\\SafoSweep when frozen as .exe, or project dir in dev."""
    if getattr(sys, "frozen", False):
        base = Path(os.environ.get("LOCALAPPDATA") or Path.home()) / "SafoSweep"
        base.mkdir(parents=True, exist_ok=True)
        return base
    return Path(__file__).parent


DATA_DIR = _get_data_dir()
STATS_FILE = DATA_DIR / "safo_stats.json"
SETTINGS_FILE = DATA_DIR / "safo_settings.json"

APP_VERSION = "1.0.0"
DEFAULT_UPDATE_URL = "https://raw.githubusercontent.com/merekxi/safosw/main/version.json"

DEFAULT_SETTINGS = {
    "language": "ar",
    "theme": "dark",
    "auto_profile": True,
    "auto_scan": False,
    "sound_fx": True,
    "motion_fx": True,
    "ultra_light": False,
    "confirm_recycle": False,
    "minimize_to_tray": False,
    "mini_widget_on_close": True,
    "mini_widget_mode": "edge",
    "desktop_context_menu": False,
    "auto_ram_guard": False,
    "excluded_apps": [],
    "excluded_paths": [],
    "update_url": DEFAULT_UPDATE_URL,
}

APP_EXCLUSION_KEYWORDS = {
    "chrome": "\\google\\chrome\\",
    "edge": "\\microsoft\\edge\\",
    "brave": "\\bravesoftware\\",
    "firefox": "\\mozilla\\firefox\\",
    "opera": "\\opera software\\",
    "discord": "\\discord\\",
    "vscode": "\\roaming\\code\\",
    "spotify": "\\spotify\\",
}

# Settings that the automatic device profile is allowed to control
PROFILE_KEYS = ("ultra_light", "motion_fx", "sound_fx")

_DEVICE_PROFILE_CACHE: dict | None = None


def _reg_read(root, path: str, name: str) -> str:
    import winreg

    try:
        with winreg.OpenKey(root, path, 0, winreg.KEY_READ) as k:
            return str(winreg.QueryValueEx(k, name)[0]).strip()
    except OSError:
        return ""


def _detect_gpu_names() -> list[str]:
    import winreg

    names: list[str] = []
    base = r"SYSTEM\CurrentControlSet\Control\Class\{4d36e968-e325-11ce-bfc1-08002be10318}"
    try:
        with winreg.OpenKey(winreg.HKEY_LOCAL_MACHINE, base, 0, winreg.KEY_READ) as k:
            for i in range(16):
                try:
                    sub = winreg.EnumKey(k, i)
                except OSError:
                    break
                if not sub.isdigit():
                    continue
                desc = _reg_read(winreg.HKEY_LOCAL_MACHINE, f"{base}\\{sub}", "DriverDesc")
                if desc and "basic display" not in desc.lower() and desc not in names:
                    names.append(desc)
    except OSError:
        pass
    return names


def detect_device_profile(force: bool = False) -> dict:
    """Detect hardware specs and decide the best settings tier for this PC (cached)."""
    global _DEVICE_PROFILE_CACHE
    if _DEVICE_PROFILE_CACHE is not None and not force:
        return _DEVICE_PROFILE_CACHE

    import winreg

    ram_gb = round(psutil.virtual_memory().total / (1024**3), 1)
    cores_logical = psutil.cpu_count(logical=True) or 1
    cores_physical = psutil.cpu_count(logical=False) or cores_logical

    cpu_name = _reg_read(
        winreg.HKEY_LOCAL_MACHINE,
        r"HARDWARE\DESCRIPTION\System\CentralProcessor\0",
        "ProcessorNameString",
    ) or platform.processor() or "CPU"
    cpu_name = " ".join(cpu_name.replace("(R)", "").replace("(TM)", "").replace("CPU", "").split())

    gpus = _detect_gpu_names()
    gpu_name = gpus[0] if gpus else "Integrated Graphics"
    dedicated_gpu = any(v in " ".join(gpus).lower() for v in ("nvidia", "geforce", "radeon rx", "rtx", "gtx", "arc"))

    try:
        screen_w = ctypes.windll.user32.GetSystemMetrics(0)
        screen_h = ctypes.windll.user32.GetSystemMetrics(1)
    except Exception:
        screen_w, screen_h = 0, 0

    win_build = _reg_read(winreg.HKEY_LOCAL_MACHINE, r"SOFTWARE\Microsoft\Windows NT\CurrentVersion", "CurrentBuild")
    win_name = "Windows 11" if win_build.isdigit() and int(win_build) >= 22000 else f"Windows {platform.release()}"

    # Score the machine: RAM matters most for this app, then CPU threads, then GPU
    score = 0
    score += 3 if ram_gb >= 15 else 2 if ram_gb >= 7.5 else 1 if ram_gb >= 3.5 else 0
    score += 2 if cores_logical >= 8 else 1 if cores_logical >= 4 else 0
    score += 1 if dedicated_gpu else 0

    if score <= 1:
        tier = "low"
        recommended = {"ultra_light": True, "motion_fx": False, "sound_fx": True}
    elif score <= 3:
        tier = "mid"
        recommended = {"ultra_light": False, "motion_fx": True, "sound_fx": True}
    else:
        tier = "high"
        recommended = {"ultra_light": False, "motion_fx": True, "sound_fx": True}

    _DEVICE_PROFILE_CACHE = {
        "cpu_name": cpu_name,
        "cores_physical": cores_physical,
        "cores_logical": cores_logical,
        "ram_gb": ram_gb,
        "gpu_name": gpu_name,
        "dedicated_gpu": dedicated_gpu,
        "screen": f"{screen_w}×{screen_h}" if screen_w else "--",
        "windows": win_name,
        "score": score,
        "tier": tier,
        "recommended": recommended,
    }
    return _DEVICE_PROFILE_CACHE


def _parse_ver(v: str) -> tuple[int, ...]:
    parts = []
    for seg in str(v).strip().lstrip("vV").split("."):
        digits = "".join(ch for ch in seg if ch.isdigit())
        parts.append(int(digits) if digits else 0)
    return tuple(parts or [0])


def check_for_updates() -> dict:
    """Check remote GitHub version.json manifest for updates (fast, offline-safe)."""
    st = load_settings()
    manifest_url = (st.get("update_url") or DEFAULT_UPDATE_URL).strip()
    latest_ver = APP_VERSION
    download_url = "https://www.youtube.com/@safoai"
    notes_ar = ""
    notes_en = ""
    online_checked = False

    if manifest_url.startswith(("http://", "https://")):
        try:
            req = urllib.request.Request(manifest_url, headers={"User-Agent": f"SafoSweep/{APP_VERSION}"})
            with urllib.request.urlopen(req, timeout=3.0) as resp:
                if resp.status == 200:
                    payload = json.loads(resp.read().decode("utf-8", errors="ignore"))
                    if isinstance(payload, dict) and payload.get("version"):
                        latest_ver = str(payload["version"]).strip()
                        download_url = str(payload.get("download_url") or download_url)
                        notes_ar = str(payload.get("notes_ar") or "")
                        notes_en = str(payload.get("notes_en") or "")
                        online_checked = True
        except Exception:
            pass

    has_update = _parse_ver(latest_ver) > _parse_ver(APP_VERSION)
    return {
        "current_version": APP_VERSION,
        "latest_version": latest_ver,
        "update_available": has_update,
        "online_checked": online_checked,
        "download_url": download_url,
        "notes_ar": notes_ar,
        "notes_en": notes_en,
        "checked_at": time.strftime("%Y-%m-%d %H:%M"),
        "channel_url": "https://www.youtube.com/@safoai",
    }


def load_settings() -> dict:
    data = dict(DEFAULT_SETTINGS)
    if SETTINGS_FILE.exists():
        try:
            saved = json.loads(SETTINGS_FILE.read_text(encoding="utf-8"))
            if isinstance(saved, dict):
                data.update({k: saved[k] for k in DEFAULT_SETTINGS if k in saved})
        except Exception:
            pass

    # Automatic mode: performance settings always follow the detected hardware
    if data.get("auto_profile", True):
        try:
            data.update(detect_device_profile()["recommended"])
        except Exception:
            pass
    return data


def save_settings(new_settings: dict) -> dict:
    current = load_settings()
    # Manually changing a performance setting switches automatic mode off
    if any(k in new_settings and new_settings[k] != current.get(k) for k in PROFILE_KEYS) and "auto_profile" not in new_settings:
        current["auto_profile"] = False
    for k in DEFAULT_SETTINGS:
        if k in new_settings:
            current[k] = new_settings[k]
    if current.get("auto_profile"):
        current.update(detect_device_profile()["recommended"])
    try:
        SETTINGS_FILE.write_text(json.dumps(current, ensure_ascii=False, indent=2), encoding="utf-8")
    except Exception:
        pass
    return current


def reset_stats() -> dict:
    fresh = {
        "total_cleaned_bytes": 0,
        "total_files_deleted": 0,
        "clean_runs": 0,
        "last_clean": None,
    }
    _save_stats(fresh)
    return {
        "total_cleaned_formatted": format_bytes(0),
        "total_files_deleted": 0,
        "clean_runs": 0,
        "last_clean": None,
    }


def get_categories_metadata() -> list[dict]:
    """Return category definitions instantly without scanning disk."""
    return [
        {
            "id": cat["id"],
            "name_ar": cat["name_ar"],
            "name_en": cat["name_en"],
            "desc_ar": cat["desc_ar"],
            "desc_en": cat["desc_en"],
            "icon": cat["icon"],
            "default_checked": cat["default_checked"],
            "bytes": 0,
            "formatted": None,
            "files": 0,
            "scanned": False,
        }
        for cat in CATEGORIES
    ]


def format_bytes(num_bytes: int) -> str:
    if num_bytes < 0:
        num_bytes = 0
    for unit in ("B", "KB", "MB", "GB", "TB"):
        if num_bytes < 1024.0:
            return f"{num_bytes:.1f} {unit}" if unit != "B" else f"{int(num_bytes)} B"
        num_bytes /= 1024.0
    return f"{num_bytes:.2f} PB"


def is_admin() -> bool:
    try:
        return bool(ctypes.windll.shell32.IsUserAnAdmin())
    except Exception:
        return False


def _load_stats() -> dict:
    if STATS_FILE.exists():
        try:
            return json.loads(STATS_FILE.read_text(encoding="utf-8"))
        except Exception:
            pass
    return {
        "total_cleaned_bytes": 0,
        "total_files_deleted": 0,
        "clean_runs": 0,
        "last_clean": None,
    }


def _save_stats(stats: dict) -> None:
    try:
        STATS_FILE.write_text(json.dumps(stats, ensure_ascii=False, indent=2), encoding="utf-8")
    except Exception:
        pass


def _is_path_excluded(norm_path: str, excluded_apps: list[str], excluded_paths: list[str]) -> bool:
    for app_key in excluded_apps:
        kw = APP_EXCLUSION_KEYWORDS.get(app_key.lower())
        if kw and kw in (norm_path + "\\"):
            return True
    for custom in excluded_paths:
        c_str = os.path.expandvars(str(custom).strip())
        if not c_str:
            continue
        c_norm = os.path.normcase(os.path.abspath(c_str))
        if norm_path == c_norm or norm_path.startswith(c_norm + os.sep):
            return True
    return False


def _expand_paths(patterns: list[str]) -> list[Path]:
    st = load_settings()
    exc_apps = st.get("excluded_apps") or []
    exc_paths = st.get("excluded_paths") or []

    resolved: list[Path] = []
    seen: set[str] = set()
    for pat in patterns:
        expanded = os.path.expandvars(pat)
        if any(ch in expanded for ch in ("*", "?", "[")):
            matches = glob.glob(expanded)
        else:
            matches = [expanded] if os.path.exists(expanded) else []
        for m in matches:
            norm = os.path.normcase(os.path.abspath(m))
            if norm not in seen and not _is_path_excluded(norm, exc_apps, exc_paths):
                seen.add(norm)
                resolved.append(Path(m))
    return resolved


def _scan_path(path: Path) -> tuple[int, int]:
    """Return (total_bytes, file_count) for a file or directory safely."""
    total_bytes = 0
    file_count = 0
    try:
        if path.is_file() or path.is_symlink():
            try:
                total_bytes += path.stat().st_size
                file_count += 1
            except OSError:
                pass
            return total_bytes, file_count

        for root, _dirs, files in os.walk(path, topdown=True, onerror=lambda _e: None):
            for fname in files:
                fpath = os.path.join(root, fname)
                try:
                    if not os.path.islink(fpath):
                        total_bytes += os.path.getsize(fpath)
                        file_count += 1
                except OSError:
                    continue
    except OSError:
        pass
    return total_bytes, file_count


def _delete_path_contents(path: Path) -> tuple[int, int, int]:
    """Delete contents of a directory (or a single file). Returns (freed_bytes, deleted_files, skipped_files)."""
    freed_bytes = 0
    deleted_files = 0
    skipped_files = 0

    if not path.exists():
        return 0, 0, 0

    if path.is_file() or path.is_symlink():
        try:
            size = path.stat().st_size if not path.is_symlink() else 0
            path.unlink()
            return size, 1, 0
        except OSError:
            return 0, 0, 1

    for root, dirs, files in os.walk(path, topdown=False, onerror=lambda _e: None):
        for fname in files:
            fpath = os.path.join(root, fname)
            try:
                size = os.path.getsize(fpath) if not os.path.islink(fpath) else 0
                os.chmod(fpath, 0o777)
                os.unlink(fpath)
                freed_bytes += size
                deleted_files += 1
            except OSError:
                skipped_files += 1
        for dname in dirs:
            dpath = os.path.join(root, dname)
            try:
                os.rmdir(dpath)
            except OSError:
                pass

    return freed_bytes, deleted_files, skipped_files


class SHQUERYRBINFO(ctypes.Structure):
    _fields_ = [
        ("cbSize", wintypes.DWORD),
        ("i64Size", ctypes.c_longlong),
        ("i64NumItems", ctypes.c_longlong),
    ]


def query_recycle_bin() -> tuple[int, int]:
    try:
        info = SHQUERYRBINFO()
        info.cbSize = ctypes.sizeof(SHQUERYRBINFO)
        res = ctypes.windll.shell32.SHQueryRecycleBinW(None, ctypes.byref(info))
        if res == 0:
            return max(0, int(info.i64Size)), max(0, int(info.i64NumItems))
    except Exception:
        pass
    return 0, 0


def empty_recycle_bin() -> tuple[int, int]:
    size_before, items_before = query_recycle_bin()
    if items_before == 0 and size_before == 0:
        return 0, 0
    try:
        # SHERB_NOCONFIRMATION (1) | SHERB_NOPROGRESSUI (2) | SHERB_NOSOUND (4)
        ctypes.windll.shell32.SHEmptyRecycleBinW(None, None, 0x00000007)
        size_after, items_after = query_recycle_bin()
        return max(0, size_before - size_after), max(0, items_before - items_after)
    except Exception:
        return 0, 0


CATEGORIES = [
    {
        "id": "windows_temp",
        "name_ar": "ملفات النظام المؤقتة",
        "name_en": "Windows Temp Files",
        "desc_ar": "ملفات Temp و Prefetch وتقارير الأعطال المؤقتة",
        "desc_en": "User & Windows Temp, Prefetch, Crash Dumps",
        "icon": "temp",
        "default_checked": True,
        "paths": [
            r"%TEMP%",
            r"%LOCALAPPDATA%\Temp",
            r"C:\Windows\Temp",
            r"C:\Windows\Prefetch",
            r"C:\Windows\SoftwareDistribution\Download",
            r"%LOCALAPPDATA%\CrashDumps",
            r"%LOCALAPPDATA%\Microsoft\Windows\WER\ReportArchive",
            r"%LOCALAPPDATA%\Microsoft\Windows\WER\ReportQueue",
        ],
    },
    {
        "id": "browser_cache",
        "name_ar": "كاش المتصفحات",
        "name_en": "Browser Caches",
        "desc_ar": "كاش Chrome و Edge و Brave و Firefox (بدون مسح كلمات المرور)",
        "desc_en": "Chrome, Edge, Brave, Opera & Firefox cache (passwords safe)",
        "icon": "browser",
        "default_checked": True,
        "paths": [
            r"%LOCALAPPDATA%\Google\Chrome\User Data\*\Cache\Cache_Data",
            r"%LOCALAPPDATA%\Google\Chrome\User Data\*\Code Cache",
            r"%LOCALAPPDATA%\Google\Chrome\User Data\*\GPUCache",
            r"%LOCALAPPDATA%\Microsoft\Edge\User Data\*\Cache\Cache_Data",
            r"%LOCALAPPDATA%\Microsoft\Edge\User Data\*\Code Cache",
            r"%LOCALAPPDATA%\Microsoft\Edge\User Data\*\GPUCache",
            r"%LOCALAPPDATA%\BraveSoftware\Brave-Browser\User Data\*\Cache\Cache_Data",
            r"%LOCALAPPDATA%\BraveSoftware\Brave-Browser\User Data\*\Code Cache",
            r"%LOCALAPPDATA%\Opera Software\Opera Stable\Cache\Cache_Data",
            r"%LOCALAPPDATA%\Opera Software\Opera GX Stable\Cache\Cache_Data",
            r"%LOCALAPPDATA%\Mozilla\Firefox\Profiles\*\cache2",
        ],
    },
    {
        "id": "app_cache",
        "name_ar": "كاش البرامج والألعاب",
        "name_en": "App & Shader Caches",
        "desc_ar": "Discord و VS Code و Spotify و DirectX/GPU Shader Cache",
        "desc_en": "Discord, VS Code, Spotify, DirectX & GPU Shader Caches",
        "icon": "apps",
        "default_checked": True,
        "paths": [
            r"%APPDATA%\discord\Cache\Cache_Data",
            r"%APPDATA%\discord\Code Cache",
            r"%APPDATA%\discord\GPUCache",
            r"%APPDATA%\Code\Cache\Cache_Data",
            r"%APPDATA%\Code\CachedData",
            r"%APPDATA%\Code\GPUCache",
            r"%LOCALAPPDATA%\Spotify\Storage",
            r"%LOCALAPPDATA%\D3DSCache",
            r"%LOCALAPPDATA%\NVIDIA\DXCache",
            r"%LOCALAPPDATA%\NVIDIA\GLCache",
            r"%LOCALAPPDATA%\AMD\DxCache",
            r"%LOCALAPPDATA%\Microsoft\Windows\Explorer\thumbcache_*.db",
        ],
    },
    {
        "id": "dev_cache",
        "name_ar": "كاش أدوات المطورين",
        "name_en": "Developer Caches",
        "desc_ar": "كاش الحزم المؤقت لـ pip و npm و Yarn",
        "desc_en": "Temporary package caches for pip, npm, and Yarn",
        "icon": "dev",
        "default_checked": False,
        "paths": [
            r"%LOCALAPPDATA%\pip\cache",
            r"%LOCALAPPDATA%\npm-cache",
            r"%LOCALAPPDATA%\Yarn\Cache",
        ],
    },
    {
        "id": "recycle_bin",
        "name_ar": "سلة المحذوفات",
        "name_en": "Recycle Bin",
        "desc_ar": "إفراغ الملفات المحذوفة من سلة المحذوفات نهائياً",
        "desc_en": "Permanently empty deleted items from Recycle Bin",
        "icon": "trash",
        "default_checked": True,
        "special": "recycle_bin",
        "paths": [],
    },
]


def get_system_telemetry() -> dict:
    vm = psutil.virtual_memory()
    disk = psutil.disk_usage(os.environ.get("SystemDrive", "C:") + "\\")
    cpu_pct = psutil.cpu_percent(interval=0.15)
    boot_ts = psutil.boot_time()
    uptime_sec = max(0, int(time.time() - boot_ts))
    hours, rem = divmod(uptime_sec, 3600)
    minutes, _ = divmod(rem, 60)

    stats = _load_stats()
    # Compute overall PC Health Score (0-100)
    ram_penalty = max(0.0, (vm.percent - 55.0) * 0.45)
    disk_penalty = max(0.0, (disk.percent - 70.0) * 0.65)
    cpu_penalty = max(0.0, (cpu_pct - 60.0) * 0.35)
    health_score = int(max(35, min(99, round(100 - ram_penalty - disk_penalty - cpu_penalty))))

    return {
        "cpu_percent": round(cpu_pct, 1),
        "ram_percent": round(vm.percent, 1),
        "ram_used_gb": round(vm.used / (1024**3), 1),
        "ram_total_gb": round(vm.total / (1024**3), 1),
        "ram_available_gb": round(vm.available / (1024**3), 1),
        "disk_percent": round(disk.percent, 1),
        "disk_used_gb": round(disk.used / (1024**3), 1),
        "disk_free_gb": round(disk.free / (1024**3), 1),
        "disk_total_gb": round(disk.total / (1024**3), 1),
        "health_score": health_score,
        "uptime": f"{hours}h {minutes}m",
        "os_name": f"{platform.system()} {platform.release()}",
        "is_admin": is_admin(),
        "total_cleaned_formatted": format_bytes(stats.get("total_cleaned_bytes", 0)),
        "total_files_deleted": stats.get("total_files_deleted", 0),
        "clean_runs": stats.get("clean_runs", 0),
        "last_clean": stats.get("last_clean"),
    }


def scan_single_category(cat_id: str) -> dict | None:
    """Scan one category and return its size, file count, and short sample folder labels."""
    for cat in CATEGORIES:
        if cat["id"] != cat_id:
            continue

        samples: list[str] = []
        if cat.get("special") == "recycle_bin":
            c_bytes, c_files = query_recycle_bin()
            samples = ["$Recycle.Bin"]
        else:
            c_bytes = 0
            c_files = 0
            for p in _expand_paths(cat["paths"]):
                b, f = _scan_path(p)
                c_bytes += b
                c_files += f
                if f > 0 and len(samples) < 4:
                    parts = p.parts[-2:] if len(p.parts) >= 2 else p.parts
                    label = "\\".join(parts)
                    if label not in samples:
                        samples.append(label)

        return {
            "id": cat["id"],
            "name_ar": cat["name_ar"],
            "name_en": cat["name_en"],
            "desc_ar": cat["desc_ar"],
            "desc_en": cat["desc_en"],
            "icon": cat["icon"],
            "default_checked": cat["default_checked"],
            "bytes": c_bytes,
            "formatted": format_bytes(c_bytes),
            "files": c_files,
            "scanned": True,
            "samples": samples,
        }
    return None


def scan_all_categories() -> dict:
    results = []
    grand_bytes = 0
    grand_files = 0

    for cat in CATEGORIES:
        if cat.get("special") == "recycle_bin":
            c_bytes, c_files = query_recycle_bin()
        else:
            c_bytes = 0
            c_files = 0
            for p in _expand_paths(cat["paths"]):
                b, f = _scan_path(p)
                c_bytes += b
                c_files += f

        grand_bytes += c_bytes
        grand_files += c_files
        results.append(
            {
                "id": cat["id"],
                "name_ar": cat["name_ar"],
                "name_en": cat["name_en"],
                "desc_ar": cat["desc_ar"],
                "desc_en": cat["desc_en"],
                "icon": cat["icon"],
                "default_checked": cat["default_checked"],
                "bytes": c_bytes,
                "formatted": format_bytes(c_bytes),
                "files": c_files,
                "scanned": True,
            }
        )

    return {
        "categories": results,
        "total_bytes": grand_bytes,
        "total_formatted": format_bytes(grand_bytes),
        "total_files": grand_files,
    }


def clean_categories(selected_ids: list[str]) -> dict:
    selected_set = set(selected_ids)
    total_freed = 0
    total_deleted = 0
    total_skipped = 0
    details = []

    for cat in CATEGORIES:
        if cat["id"] not in selected_set:
            continue

        if cat.get("special") == "recycle_bin":
            freed, deleted = empty_recycle_bin()
            skipped = 0
        else:
            freed = 0
            deleted = 0
            skipped = 0
            for p in _expand_paths(cat["paths"]):
                fb, df, sf = _delete_path_contents(p)
                freed += fb
                deleted += df
                skipped += sf

        total_freed += freed
        total_deleted += deleted
        total_skipped += skipped
        details.append(
            {
                "id": cat["id"],
                "name_ar": cat["name_ar"],
                "name_en": cat["name_en"],
                "freed_bytes": freed,
                "freed_formatted": format_bytes(freed),
                "deleted_files": deleted,
                "skipped_files": skipped,
            }
        )

    stats = _load_stats()
    stats["total_cleaned_bytes"] = stats.get("total_cleaned_bytes", 0) + total_freed
    stats["total_files_deleted"] = stats.get("total_files_deleted", 0) + total_deleted
    stats["clean_runs"] = stats.get("clean_runs", 0) + 1
    stats["last_clean"] = time.strftime("%Y-%m-%d %H:%M")
    _save_stats(stats)

    return {
        "freed_bytes": total_freed,
        "freed_formatted": format_bytes(total_freed),
        "deleted_files": total_deleted,
        "skipped_files": total_skipped,
        "details": details,
        "stats": {
            "total_cleaned_formatted": format_bytes(stats["total_cleaned_bytes"]),
            "total_files_deleted": stats["total_files_deleted"],
            "clean_runs": stats["clean_runs"],
            "last_clean": stats["last_clean"],
        },
    }


def optimize_ram_and_network() -> dict:
    """Safely trim process working sets (freeing unused RAM) and flush DNS cache."""
    vm_before = psutil.virtual_memory()
    trimmed_count = 0

    PROCESS_QUERY_INFORMATION = 0x0400
    PROCESS_SET_QUOTA = 0x0100
    kernel32 = ctypes.windll.kernel32
    psapi = ctypes.windll.psapi

    for proc in psutil.process_iter(["pid"]):
        pid = proc.info["pid"]
        if pid <= 4:
            continue
        handle = kernel32.OpenProcess(PROCESS_QUERY_INFORMATION | PROCESS_SET_QUOTA, False, pid)
        if handle:
            try:
                if psapi.EmptyWorkingSet(handle):
                    trimmed_count += 1
            except Exception:
                pass
            finally:
                kernel32.CloseHandle(handle)

    dns_flushed = False
    try:
        res = subprocess.run(
            ["ipconfig", "/flushdns"],
            capture_output=True,
            text=True,
            creationflags=0x08000000,  # CREATE_NO_WINDOW
            timeout=10,
        )
        dns_flushed = res.returncode == 0
    except Exception:
        pass

    time.sleep(0.35)
    vm_after = psutil.virtual_memory()
    ram_freed_bytes = max(0, vm_before.used - vm_after.used)

    return {
        "ram_freed_bytes": ram_freed_bytes,
        "ram_freed_formatted": format_bytes(ram_freed_bytes),
        "ram_before_percent": round(vm_before.percent, 1),
        "ram_after_percent": round(vm_after.percent, 1),
        "processes_optimized": trimmed_count,
        "dns_flushed": dns_flushed,
    }


def _extract_exe_path(cmd: str) -> str:
    """Extract the actual executable path from a Windows Run command string."""
    cmd = cmd.strip()
    if cmd.startswith('"'):
        end = cmd.find('"', 1)
        if end != -1:
            return os.path.expandvars(cmd[1:end])
    # Unquoted: split before arguments like -- or /
    lower = cmd.lower()
    for ext in (".exe", ".bat", ".cmd", ".vbs"):
        idx = lower.find(ext)
        if idx != -1:
            return os.path.expandvars(cmd[: idx + len(ext)])
    return os.path.expandvars(cmd.split()[0]) if cmd else ""


_ICON_CACHE: dict[str, bytes] = {}


class _SHFILEINFOW(ctypes.Structure):
    _fields_ = [
        ("hIcon", ctypes.c_void_p),
        ("iIcon", ctypes.c_int),
        ("dwAttributes", wintypes.DWORD),
        ("szDisplayName", wintypes.WCHAR * 260),
        ("szTypeName", wintypes.WCHAR * 80),
    ]


class _ICONINFO(ctypes.Structure):
    _fields_ = [
        ("fIcon", wintypes.BOOL),
        ("xHotspot", wintypes.DWORD),
        ("yHotspot", wintypes.DWORD),
        ("hbmMask", ctypes.c_void_p),
        ("hbmColor", ctypes.c_void_p),
    ]


class _BITMAPINFOHEADER(ctypes.Structure):
    _fields_ = [
        ("biSize", wintypes.DWORD),
        ("biWidth", wintypes.LONG),
        ("biHeight", wintypes.LONG),
        ("biPlanes", wintypes.WORD),
        ("biBitCount", wintypes.WORD),
        ("biCompression", wintypes.DWORD),
        ("biSizeImage", wintypes.DWORD),
        ("biXPelsPerMeter", wintypes.LONG),
        ("biYPelsPerMeter", wintypes.LONG),
        ("biClrUsed", wintypes.DWORD),
        ("biClrImportant", wintypes.DWORD),
    ]


_shell32 = ctypes.windll.shell32
_user32 = ctypes.windll.user32
_gdi32 = ctypes.windll.gdi32

_shell32.SHGetFileInfoW.argtypes = [wintypes.LPCWSTR, wintypes.DWORD, ctypes.POINTER(_SHFILEINFOW), wintypes.UINT, wintypes.UINT]
_shell32.SHGetFileInfoW.restype = ctypes.c_void_p
_user32.GetIconInfo.argtypes = [ctypes.c_void_p, ctypes.POINTER(_ICONINFO)]
_user32.DestroyIcon.argtypes = [ctypes.c_void_p]
_user32.GetDC.argtypes = [ctypes.c_void_p]
_user32.GetDC.restype = ctypes.c_void_p
_user32.ReleaseDC.argtypes = [ctypes.c_void_p, ctypes.c_void_p]
_gdi32.DeleteObject.argtypes = [ctypes.c_void_p]
_gdi32.GetDIBits.argtypes = [ctypes.c_void_p, ctypes.c_void_p, wintypes.UINT, wintypes.UINT, ctypes.c_void_p, ctypes.c_void_p, wintypes.UINT]


def extract_windows_icon_png(target: str) -> bytes:
    """Extract the real native Windows icon (32x32 PNG) for any file, folder, exe, or extension."""
    import io
    from PIL import Image

    if not target:
        return b""

    target = os.path.expandvars(target.strip())
    is_dir = os.path.isdir(target)
    exists = os.path.exists(target)
    if exists and (is_dir or target.lower().endswith((".exe", ".ico", ".lnk"))):
        cache_key = f"path:{os.path.normcase(target)}"
    else:
        ext = Path(target).suffix.lower()
        cache_key = f"ext:{ext}" if ext else f"path:{os.path.normcase(target)}"

    if cache_key in _ICON_CACHE:
        return _ICON_CACHE[cache_key]

    shfi = _SHFILEINFOW()
    flags = 0x000000100 | 0x000000000  # SHGFI_ICON | SHGFI_LARGEICON
    attrs = 0
    if not exists:
        flags |= 0x000000010  # SHGFI_USEFILEATTRIBUTES
        attrs = 0x80

    res = _shell32.SHGetFileInfoW(target, attrs, ctypes.byref(shfi), ctypes.sizeof(shfi), flags)
    png_bytes = b""
    if res and shfi.hIcon:
        try:
            ii = _ICONINFO()
            if _user32.GetIconInfo(shfi.hIcon, ctypes.byref(ii)):
                try:
                    w, h = 32, 32
                    hdc = _user32.GetDC(None)
                    bmi = _BITMAPINFOHEADER()
                    bmi.biSize = ctypes.sizeof(_BITMAPINFOHEADER)
                    bmi.biWidth = w
                    bmi.biHeight = -h
                    bmi.biPlanes = 1
                    bmi.biBitCount = 32
                    bmi.biCompression = 0
                    buf = (ctypes.c_ubyte * (w * h * 4))()
                    _gdi32.GetDIBits(hdc, ii.hbmColor, 0, h, buf, ctypes.byref(bmi), 0)
                    _user32.ReleaseDC(None, hdc)
                    img = Image.frombuffer("RGBA", (w, h), bytes(buf), "raw", "BGRA", 0, 1)
                    out = io.BytesIO()
                    img.save(out, format="PNG")
                    png_bytes = out.getvalue()
                finally:
                    if ii.hbmColor:
                        _gdi32.DeleteObject(ii.hbmColor)
                    if ii.hbmMask:
                        _gdi32.DeleteObject(ii.hbmMask)
        finally:
            _user32.DestroyIcon(shfi.hIcon)

    if len(_ICON_CACHE) < 128 and png_bytes:
        _ICON_CACHE[cache_key] = png_bytes
    return png_bytes


def _classify_startup_app(name: str, cmd: str) -> str:
    text = f"{name} {cmd}".lower()
    if "discord" in text:
        return "discord"
    if "steam" in text or "epic" in text or "riot" in text:
        return "game"
    if "spotify" in text:
        return "spotify"
    if "onedrive" in text or "dropbox" in text or "gdrive" in text:
        return "cloud"
    if any(b in text for b in ("chrome", "edge", "firefox", "brave", "opera")):
        return "browser"
    if any(g in text for g in ("nvidia", "amd", "radeon", "geforce", "intel")):
        return "gpu"
    if any(a in text for a in ("realtek", "audio", "sound", "nahimic")):
        return "audio"
    if any(s in text for s in ("security", "defender", "antivirus", "malware")):
        return "security"
    return "app"


def get_startup_items() -> list[dict]:
    """Read Windows current-user startup apps safely via winreg."""
    import winreg

    items: list[dict] = []
    run_path = r"Software\Microsoft\Windows\CurrentVersion\Run"
    disabled_path = r"Software\Microsoft\Windows\CurrentVersion\Explorer\StartupApproved\Run"

    disabled_map: dict[str, bool] = {}
    try:
        with winreg.OpenKey(winreg.HKEY_CURRENT_USER, disabled_path, 0, winreg.KEY_READ) as dk:
            idx = 0
            while True:
                try:
                    name, val, _ = winreg.EnumValue(dk, idx)
                    if isinstance(val, (bytes, bytearray)) and len(val) > 0:
                        disabled_map[name] = val[0] != 0x02
                    idx += 1
                except OSError:
                    break
    except OSError:
        pass

    try:
        with winreg.OpenKey(winreg.HKEY_CURRENT_USER, run_path, 0, winreg.KEY_READ) as rk:
            idx = 0
            while True:
                try:
                    name, cmd, _ = winreg.EnumValue(rk, idx)
                    is_disabled = disabled_map.get(name, False)
                    cmd_str = str(cmd)
                    items.append(
                        {
                            "name": name,
                            "command": cmd_str,
                            "exe_path": _extract_exe_path(cmd_str),
                            "icon": _classify_startup_app(name, cmd_str),
                            "enabled": not is_disabled,
                        }
                    )
                    idx += 1
                except OSError:
                    break
    except OSError:
        pass

    return items


def toggle_startup_item(name: str, enable: bool) -> dict:
    """Enable or disable a Windows startup app via StartupApproved registry key."""
    import winreg

    disabled_path = r"Software\Microsoft\Windows\CurrentVersion\Explorer\StartupApproved\Run"
    try:
        key = winreg.CreateKey(winreg.HKEY_CURRENT_USER, disabled_path)
        with key:
            # 12-byte StartupApproved struct: 0x02 = enabled, 0x03 = disabled
            payload = (b"\x02" if enable else b"\x03") + b"\x00" * 11
            winreg.SetValueEx(key, name, 0, winreg.REG_BINARY, payload)
        return {"ok": True, "name": name, "enabled": enable}
    except Exception as exc:
        return {"ok": False, "error": str(exc)}


def _classify_file_ext(fname: str) -> str:
    ext = Path(fname).suffix.lower()
    if ext in (".mp4", ".mkv", ".avi", ".mov", ".webm", ".wmv"):
        return "video"
    if ext in (".zip", ".rar", ".7z", ".tar", ".gz"):
        return "archive"
    if ext in (".exe", ".msi", ".msix", ".bat"):
        return "installer"
    if ext in (".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp", ".psd"):
        return "image"
    if ext in (".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx", ".txt"):
        return "doc"
    if ext in (".mp3", ".wav", ".flac", ".aac", ".ogg"):
        return "audio"
    if ext in (".iso", ".img", ".vhd", ".vhdx"):
        return "disk"
    return "file"


def send_to_recycle_bin(file_paths: list[str]) -> dict:
    """Safely move selected large files to Windows Recycle Bin using SHFileOperationW."""
    class SHFILEOPSTRUCTW(ctypes.Structure):
        _fields_ = [
            ("hwnd", wintypes.HWND),
            ("wFunc", wintypes.UINT),
            ("pFrom", wintypes.LPCWSTR),
            ("pTo", wintypes.LPCWSTR),
            ("fFlags", wintypes.WORD),
            ("fAnyOperationsAborted", wintypes.BOOL),
            ("hNameMappings", ctypes.c_void_p),
            ("lpszProgressTitle", wintypes.LPCWSTR),
        ]

    FO_DELETE = 0x0003
    FOF_SILENT = 0x0004
    FOF_NOCONFIRMATION = 0x0010
    FOF_ALLOWUNDO = 0x0040
    FOF_NOERRORUI = 0x0400

    freed_bytes = 0
    deleted_count = 0
    failed = 0

    for fp in file_paths:
        norm = os.path.normpath(fp)
        if not os.path.isfile(norm):
            failed += 1
            continue
        try:
            size = os.path.getsize(norm)
        except OSError:
            size = 0

        op = SHFILEOPSTRUCTW()
        op.wFunc = FO_DELETE
        op.pFrom = norm + "\0\0"
        op.fFlags = FOF_ALLOWUNDO | FOF_NOCONFIRMATION | FOF_SILENT | FOF_NOERRORUI
        res = ctypes.windll.shell32.SHFileOperationW(ctypes.byref(op))
        if res == 0 and not op.fAnyOperationsAborted:
            freed_bytes += size
            deleted_count += 1
        else:
            failed += 1

    return {
        "freed_bytes": freed_bytes,
        "freed_formatted": format_bytes(freed_bytes),
        "deleted_count": deleted_count,
        "failed": failed,
    }


def analyze_large_files(limit: int = 18) -> dict:
    """Analyze user folders for disk usage breakdown and largest files."""
    user_home = Path.home()
    targets = [
        ("Downloads", "التنزيلات", user_home / "Downloads"),
        ("Desktop", "سطح المكتب", user_home / "Desktop"),
        ("Documents", "المستندات", user_home / "Documents"),
        ("Videos", "الفيديوهات", user_home / "Videos"),
        ("Pictures", "الصور", user_home / "Pictures"),
    ]

    folders = []
    large_files = []
    min_size = 5 * 1024 * 1024  # 5 MB threshold

    for en_name, ar_name, fpath in targets:
        if not fpath.exists():
            continue
        f_bytes = 0
        f_count = 0
        try:
            for root, _dirs, files in os.walk(fpath, topdown=True, onerror=lambda _e: None):
                for fname in files:
                    full = os.path.join(root, fname)
                    try:
                        if os.path.islink(full):
                            continue
                        sz = os.path.getsize(full)
                        f_bytes += sz
                        f_count += 1
                        if sz >= min_size:
                            large_files.append(
                                {
                                    "name": fname,
                                    "path": full,
                                    "folder": en_name,
                                    "file_type": _classify_file_ext(fname),
                                    "bytes": sz,
                                    "formatted": format_bytes(sz),
                                }
                            )
                    except OSError:
                        continue
        except OSError:
            pass

        folders.append(
            {
                "name_en": en_name,
                "name_ar": ar_name,
                "path": str(fpath),
                "bytes": f_bytes,
                "formatted": format_bytes(f_bytes),
                "files": f_count,
            }
        )

    large_files.sort(key=lambda x: x["bytes"], reverse=True)
    return {
        "folders": folders,
        "large_files": large_files[:limit],
    }


def open_file_location(file_path: str) -> bool:
    try:
        if os.path.exists(file_path):
            subprocess.Popen(["explorer", "/select,", os.path.normpath(file_path)])
            return True
    except Exception:
        pass
    return False



def quick_sweep_and_boost() -> dict:
    """Fast 1-click mini cleanup (Temp + App Cache) + RAM & DNS boost without opening main UI."""
    clean_res = clean_categories(["windows_temp", "app_cache"])
    boost_res = optimize_ram_and_network()
    combined_bytes = int(clean_res.get("freed_bytes", 0)) + int(boost_res.get("ram_freed_bytes", 0))
    return {
        "cache_freed_bytes": clean_res["freed_bytes"],
        "cache_freed_formatted": clean_res["freed_formatted"],
        "deleted_files": clean_res["deleted_files"],
        "ram_freed_bytes": boost_res["ram_freed_bytes"],
        "ram_freed_formatted": boost_res["ram_freed_formatted"],
        "ram_after_percent": boost_res["ram_after_percent"],
        "dns_flushed": boost_res["dns_flushed"],
        "combined_formatted": format_bytes(combined_bytes),
    }


def set_desktop_context_menu(enable: bool, command_str: str, icon_path: str) -> dict:
    """Register or remove 'SafoSweep Quick Clean' in Windows Desktop Right-Click Menu (HKCU, no UAC needed)."""
    import winreg

    shell_key_path = r"Software\Classes\Directory\Background\shell\SafoSweep"
    cmd_key_path = shell_key_path + r"\command"

    if enable:
        try:
            lang = load_settings().get("language", "ar")
            label = "SafoSweep — تنظيف وتسريع فوري" if lang == "ar" else "SafoSweep — Instant Clean & Boost"
            with winreg.CreateKey(winreg.HKEY_CURRENT_USER, shell_key_path) as sk:
                winreg.SetValueEx(sk, "", 0, winreg.REG_SZ, label)
                if icon_path and os.path.exists(icon_path):
                    winreg.SetValueEx(sk, "Icon", 0, winreg.REG_SZ, icon_path)
            with winreg.CreateKey(winreg.HKEY_CURRENT_USER, cmd_key_path) as ck:
                winreg.SetValueEx(ck, "", 0, winreg.REG_SZ, command_str)
            return {"ok": True, "enabled": True}
        except Exception as exc:
            return {"ok": False, "error": str(exc)}
    else:
        try:
            try:
                winreg.DeleteKey(winreg.HKEY_CURRENT_USER, cmd_key_path)
            except OSError:
                pass
            try:
                winreg.DeleteKey(winreg.HKEY_CURRENT_USER, shell_key_path)
            except OSError:
                pass
            return {"ok": True, "enabled": False}
        except Exception as exc:
            return {"ok": False, "error": str(exc)}
