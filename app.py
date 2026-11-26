import ctypes
import os
import sys
import threading
import time
import webbrowser
from pathlib import Path

import psutil
from flask import Flask, Response, jsonify, request, send_from_directory

import cleaner
import mini_widget

os.environ.setdefault(
    "WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS",
    "--disable-geolocation --disable-features=Geolocation --deny-permission-prompts",
)

BUNDLE_DIR = Path(getattr(sys, "_MEIPASS", Path(__file__).parent)).resolve()
BASE_DIR = Path(sys.executable).parent.resolve() if getattr(sys, "frozen", False) else Path(__file__).parent.resolve()
UI_DIR = BUNDLE_DIR / "ui"
ASSETS_DIR = BUNDLE_DIR / "assets"

app = Flask(__name__, static_folder=str(UI_DIR), static_url_path="")

_MAIN_WINDOW = None
_MINI_WINDOW = None
_MINI_STATE = {
    "base_mode": "edge",   # "edge" (18x48 side sliver) or "dot" (40x40 micro icon)
    "expanded": False,     # True -> 188x40 slim pill
    "side": "right",       # "right" or "left"
    "x": 100,
    "y": 300,
    "sw": 1920,
    "sh": 1080,
}
EDGE_W, EDGE_H = 32, 68
DOT_W, DOT_H = 44, 44
PILL_W, PILL_H = 52, 184

_TRAY_ICON = None
_FORCE_QUIT = False
_TRAY_HINT_SHOWN = False
_INSTANCE_MUTEX = None
_PORT_FILE = cleaner.DATA_DIR / "running_port.txt"


def _acquire_single_instance_or_focus() -> bool:
    """Ensure only one SafoSweep GUI instance runs; if already running, bring it to front and return False."""
    global _INSTANCE_MUTEX
    import urllib.request

    kernel32 = ctypes.windll.kernel32
    ERROR_ALREADY_EXISTS = 183
    mutex = kernel32.CreateMutexW(None, False, "Local\\SafoSweep_SingleInstance_Mutex_v1")
    if kernel32.GetLastError() == ERROR_ALREADY_EXISTS:
        if mutex:
            kernel32.CloseHandle(mutex)
        try:
            if _PORT_FILE.exists():
                port_str = _PORT_FILE.read_text(encoding="utf-8").strip()
                if port_str.isdigit():
                    req = urllib.request.Request(
                        f"http://127.0.0.1:{port_str}/api/mini/expand",
                        data=b"{}",
                        method="POST",
                    )
                    urllib.request.urlopen(req, timeout=1.5).close()
        except Exception:
            pass
        return False

    _INSTANCE_MUTEX = mutex
    return True


def _hide_mini_from_taskbar() -> None:
    """Ensure SafoSweep Mini NEVER appears on the Windows Taskbar."""
    try:
        user32 = ctypes.windll.user32
        hwnd = user32.FindWindowW(None, "SafoSweep Mini") or user32.FindWindowW(None, "SafoSweep Micro")

        if _MINI_WINDOW is not None and getattr(_MINI_WINDOW, "native", None) is not None:
            native_form = _MINI_WINDOW.native
            try:
                from System import Action

                def _ui_hide():
                    try:
                        native_form.ShowInTaskbar = False
                    except Exception:
                        pass

                if getattr(native_form, "InvokeRequired", False):
                    native_form.BeginInvoke(Action(_ui_hide))
                else:
                    _ui_hide()
            except Exception:
                pass
            if not hwnd:
                try:
                    hwnd = int(native_form.Handle.ToInt64())
                except Exception:
                    pass

        if not hwnd:
            return
        GWL_EXSTYLE = -20
        WS_EX_TOOLWINDOW = 0x00000080
        WS_EX_APPWINDOW = 0x00040000
        SWP_NOSIZE = 0x0001
        SWP_NOMOVE = 0x0002
        SWP_NOZORDER = 0x0004
        SWP_FRAMECHANGED = 0x0020

        get_long = getattr(user32, "GetWindowLongPtrW", user32.GetWindowLongW)
        set_long = getattr(user32, "SetWindowLongPtrW", user32.SetWindowLongW)
        get_long.argtypes = [ctypes.c_void_p, ctypes.c_int]
        get_long.restype = ctypes.c_longlong
        set_long.argtypes = [ctypes.c_void_p, ctypes.c_int, ctypes.c_longlong]
        set_long.restype = ctypes.c_longlong

        style = get_long(hwnd, GWL_EXSTYLE)
        new_style = (style | WS_EX_TOOLWINDOW) & ~WS_EX_APPWINDOW
        if new_style != style:
            set_long(hwnd, GWL_EXSTYLE, new_style)
            user32.SetWindowPos(hwnd, 0, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE | SWP_NOZORDER | SWP_FRAMECHANGED)
    except Exception:
        pass


def _apply_mini_geometry() -> dict:
    """Resize and position _MINI_WINDOW cleanly according to _MINI_STATE."""
    sw = _MINI_STATE["sw"]
    sh = _MINI_STATE["sh"]
    y = max(24, min(sh - PILL_H - 24, int(_MINI_STATE["y"])))
    _MINI_STATE["y"] = y

    if _MINI_STATE["expanded"]:
        w, h = PILL_W, PILL_H
        if _MINI_STATE["base_mode"] == "edge":
            x = (sw - PILL_W) if _MINI_STATE["side"] == "right" else 0
        else:
            x = max(6, min(sw - PILL_W - 6, int(_MINI_STATE["x"])))
    elif _MINI_STATE["base_mode"] == "edge":
        w, h = EDGE_W, EDGE_H
        x = (sw - EDGE_W) if _MINI_STATE["side"] == "right" else 0
        _MINI_STATE["x"] = x
    else:
        w, h = DOT_W, DOT_H
        x = max(4, min(sw - DOT_W - 4, int(_MINI_STATE["x"])))
        _MINI_STATE["x"] = x

        def _ui_resize_move():
            try:
                native_form = getattr(_MINI_WINDOW, "native", None)
                if native_form is not None:
                    from System import Action
                    from System.Drawing import Size, Point
                    from System.Windows.Forms import FormBorderStyle

                    def _do():
                        try:
                            native_form.FormBorderStyle = getattr(FormBorderStyle, "None")
                            native_form.MinimumSize = Size(16, 16)
                            native_form.Size = Size(w, h)
                            native_form.Location = Point(x, y)
                            native_form.ShowInTaskbar = False
                        except Exception:
                            pass

                    if getattr(native_form, "InvokeRequired", False):
                        native_form.BeginInvoke(Action(_do))
                    else:
                        _do()
                else:
                    _MINI_WINDOW.resize(w, h)
                    _MINI_WINDOW.move(x, y)
                _hide_mini_from_taskbar()
            except Exception:
                pass

        _ui_resize_move()

    return {
        "view": "expanded" if _MINI_STATE["expanded"] else _MINI_STATE["base_mode"],
        "base_mode": _MINI_STATE["base_mode"],
        "expanded": _MINI_STATE["expanded"],
        "side": _MINI_STATE["side"],
    }


def _build_quick_clean_command() -> tuple[str, str]:
    """Return (shell_command, icon_path) for Windows Desktop Right-Click Menu."""
    if getattr(sys, "frozen", False):
        exe = str(Path(sys.executable).resolve())
        return f'"{exe}" --quick-clean', exe
    pyw = sys.executable.replace("python.exe", "pythonw.exe")
    if not os.path.exists(pyw):
        pyw = sys.executable
    script = str(Path(__file__).resolve())
    ico = str((ASSETS_DIR / "safo_icon.ico").resolve())
    return f'"{pyw}" "{script}" --quick-clean', ico


@app.route("/")
def index():
    return send_from_directory(UI_DIR, "index.html")


@app.route("/mini.html")
def mini_html():
    return send_from_directory(UI_DIR, "mini.html")


@app.route("/assets/<path:filename>")
def serve_assets(filename):
    return send_from_directory(ASSETS_DIR, filename)


@app.route("/api/telemetry")
def api_telemetry():
    return jsonify(cleaner.get_system_telemetry())


@app.route("/api/categories")
def api_categories():
    return jsonify({"categories": cleaner.get_categories_metadata()})


@app.route("/api/settings", methods=["GET", "POST"])
def api_settings():
    if request.method == "POST":
        data = request.get_json(silent=True) or {}
        if "desktop_context_menu" in data:
            cmd_str, ico_path = _build_quick_clean_command()
            cleaner.set_desktop_context_menu(bool(data["desktop_context_menu"]), cmd_str, ico_path)
        return jsonify(cleaner.save_settings(data))
    return jsonify(cleaner.load_settings())


@app.route("/api/device-profile", methods=["GET", "POST"])
def api_device_profile():
    if request.method == "POST":
        profile = cleaner.detect_device_profile(force=True)
        updated = cleaner.save_settings({"auto_profile": True})
        return jsonify({"profile": profile, "settings": updated})
    return jsonify({"profile": cleaner.detect_device_profile(), "settings": cleaner.load_settings()})


@app.route("/api/pick-folder", methods=["POST"])
def api_pick_folder():
    if _MAIN_WINDOW is not None:
        try:
            import webview

            folder_dialog = getattr(webview, "FOLDER_DIALOG", 20)
            result = _MAIN_WINDOW.create_file_dialog(folder_dialog)
            if result and len(result) > 0:
                return jsonify({"ok": True, "path": str(result[0])})
        except Exception as exc:
            return jsonify({"ok": False, "error": str(exc)})
    return jsonify({"ok": False, "path": None})


@app.route("/api/reset-stats", methods=["POST"])
def api_reset_stats():
    return jsonify(cleaner.reset_stats())


@app.route("/api/check-update", methods=["POST"])
def api_check_update():
    return jsonify(cleaner.check_for_updates())


@app.route("/api/relaunch-admin", methods=["POST"])
def api_relaunch_admin():
    if cleaner.is_admin():
        return jsonify({"ok": True, "already_admin": True})
    try:
        if getattr(sys, "frozen", False):
            exe_path = sys.executable
            params = ""
        else:
            exe_path = sys.executable.replace("python.exe", "pythonw.exe")
            if not os.path.exists(exe_path):
                exe_path = sys.executable
            params = f'"{Path(__file__).resolve()}"'

        res = ctypes.windll.shell32.ShellExecuteW(None, "runas", exe_path, params, str(BASE_DIR), 1)
        if res > 32:
            threading.Timer(0.4, lambda: os._exit(0)).start()
            return jsonify({"ok": True, "relaunching": True})
        return jsonify({"ok": False, "error": "cancelled"})
    except Exception as exc:
        return jsonify({"ok": False, "error": str(exc)})


@app.route("/api/scan", methods=["POST"])
def api_scan():
    return jsonify(cleaner.scan_all_categories())


@app.route("/api/scan-category", methods=["POST"])
def api_scan_category():
    data = request.get_json(silent=True) or {}
    cat_id = data.get("id", "")
    res = cleaner.scan_single_category(cat_id)
    if res is None:
        return jsonify({"error": "unknown category"}), 404
    return jsonify(res)


@app.route("/api/clean", methods=["POST"])
def api_clean():
    data = request.get_json(silent=True) or {}
    categories = data.get("categories", [])
    return jsonify(cleaner.clean_categories(categories))


@app.route("/api/boost", methods=["POST"])
def api_boost():
    return jsonify(cleaner.optimize_ram_and_network())


@app.route("/api/quick-sweep", methods=["POST"])
def api_quick_sweep():
    return jsonify(cleaner.quick_sweep_and_boost())


@app.route("/api/mini/show", methods=["POST"])
def api_mini_show():
    if _MAIN_WINDOW is not None and _MINI_WINDOW is not None:
        def _switch():
            try:
                _MAIN_WINDOW.hide()
                _MINI_WINDOW.show_capsule()
            except Exception:
                pass
        threading.Timer(0.05, _switch).start()
    return jsonify({"ok": True})


@app.route("/api/mini/state", methods=["GET", "POST"])
def api_mini_state():
    if request.method == "POST":
        data = request.get_json(silent=True) or {}
        if "expanded" in data:
            _MINI_STATE["expanded"] = bool(data["expanded"])
        if "toggle_mode" in data and data["toggle_mode"]:
            new_mode = "dot" if _MINI_STATE["base_mode"] == "edge" else "edge"
            _MINI_STATE["base_mode"] = new_mode
            if new_mode == "dot":
                sw = _MINI_STATE["sw"]
                _MINI_STATE["x"] = (sw - 64) if _MINI_STATE["side"] == "right" else 24
            cleaner.save_settings({"mini_widget_mode": new_mode})
        if "base_mode" in data and data["base_mode"] in ("edge", "dot"):
            _MINI_STATE["base_mode"] = data["base_mode"]
            cleaner.save_settings({"mini_widget_mode": data["base_mode"]})
        return jsonify(_apply_mini_geometry())
    return jsonify(
        {
            "view": "expanded" if _MINI_STATE["expanded"] else _MINI_STATE["base_mode"],
            "base_mode": _MINI_STATE["base_mode"],
            "expanded": _MINI_STATE["expanded"],
            "side": _MINI_STATE["side"],
        }
    )


@app.route("/api/mini/expand", methods=["POST"])
def api_mini_expand():
    if _MAIN_WINDOW is not None:
        def _switch():
            try:
                _MAIN_WINDOW.show()
                _MAIN_WINDOW.restore()
            except Exception:
                pass
        threading.Timer(0.05, _switch).start()
    return jsonify({"ok": True})


@app.route("/api/mini/close", methods=["POST"])
def api_mini_close():
    global _TRAY_HINT_SHOWN
    if _MINI_WINDOW is not None:
        def _hide():
            global _TRAY_HINT_SHOWN
            try:
                _MINI_STATE["expanded"] = False
                _MINI_WINDOW.hide()
                if not _TRAY_HINT_SHOWN and _TRAY_ICON is not None:
                    _TRAY_HINT_SHOWN = True
                    lang = cleaner.load_settings().get("language", "ar")
                    msg = (
                        "تم إخفاء الأداة بجانب الساعة — اضغط على أيقونة SafoSweep لإظهارها."
                        if lang == "ar"
                        else "Mini widget hidden to system tray."
                    )
                    _notify_tray("SafoSweep", msg)
            except Exception:
                pass
        threading.Timer(0.05, _hide).start()
    return jsonify({"ok": True})


@app.route("/api/mini/move", methods=["POST"])
def api_mini_move():
    if _MINI_WINDOW is not None:
        data = request.get_json(silent=True) or {}
        dx = int(data.get("dx", 0))
        dy = int(data.get("dy", 0))
        sw = _MINI_STATE["sw"]
        sh = _MINI_STATE["sh"]
        _MINI_STATE["x"] = max(0, min(sw - 18, _MINI_STATE["x"] + dx))
        _MINI_STATE["y"] = max(24, min(sh - 80, _MINI_STATE["y"] + dy))

        # Magnetic snap to left/right edge if dragged near screen sides!
        if not _MINI_STATE["expanded"]:
            if _MINI_STATE["x"] >= sw - 48:
                _MINI_STATE["side"] = "right"
                _MINI_STATE["base_mode"] = "edge"
                _MINI_STATE["x"] = sw - EDGE_W
            elif _MINI_STATE["x"] <= 24:
                _MINI_STATE["side"] = "left"
                _MINI_STATE["base_mode"] = "edge"
                _MINI_STATE["x"] = 0
            elif _MINI_STATE["base_mode"] == "edge" and (32 < _MINI_STATE["x"] < sw - 56):
                _MINI_STATE["base_mode"] = "dot"

        _apply_mini_geometry()
    return jsonify(
        {
            "ok": True,
            "view": "expanded" if _MINI_STATE["expanded"] else _MINI_STATE["base_mode"],
            "base_mode": _MINI_STATE["base_mode"],
            "side": _MINI_STATE["side"],
        }
    )


@app.route("/api/startup")
def api_startup():
    return jsonify({"items": cleaner.get_startup_items()})


@app.route("/api/startup/toggle", methods=["POST"])
def api_startup_toggle():
    data = request.get_json(silent=True) or {}
    return jsonify(cleaner.toggle_startup_item(data.get("name", ""), bool(data.get("enabled", True))))


@app.route("/api/analyze-space", methods=["POST"])
def api_analyze_space():
    return jsonify(cleaner.analyze_large_files())


@app.route("/api/open-location", methods=["POST"])
def api_open_location():
    data = request.get_json(silent=True) or {}
    return jsonify({"ok": cleaner.open_file_location(data.get("path", ""))})


@app.route("/api/delete-large-files", methods=["POST"])
def api_delete_large_files():
    data = request.get_json(silent=True) or {}
    paths = data.get("paths", [])
    return jsonify(cleaner.send_to_recycle_bin(paths))


@app.route("/api/icon")
def api_icon():
    target = request.args.get("path", "")
    png = cleaner.extract_windows_icon_png(target)
    if not png:
        return Response(status=404)
    return Response(png, mimetype="image/png", headers={"Cache-Control": "public, max-age=3600"})


@app.route("/api/open-youtube", methods=["POST"])
def api_open_youtube():
    webbrowser.open("https://www.youtube.com/@safoai")
    return jsonify({"ok": True})


@app.route("/api/open-url", methods=["POST"])
def api_open_url():
    data = request.get_json(silent=True) or {}
    target_url = str(data.get("url") or "").strip()
    if target_url.startswith(("http://", "https://")):
        webbrowser.open(target_url)
        return jsonify({"ok": True})
    return jsonify({"ok": False}), 400


@app.route("/api/quit", methods=["POST"])
def api_quit():
    global _FORCE_QUIT
    _FORCE_QUIT = True
    _stop_tray_icon()
    threading.Timer(0.12, lambda: os._exit(0)).start()
    return jsonify({"ok": True})


def _stop_tray_icon() -> None:
    if _TRAY_ICON is None:
        return
    try:
        import System

        def _cleanup():
            try:
                _TRAY_ICON.Visible = False
                _TRAY_ICON.Dispose()
            except Exception:
                pass

        native = getattr(_MAIN_WINDOW, "native", None) if _MAIN_WINDOW is not None else None
        if native is not None and getattr(native, "InvokeRequired", False):
            native.BeginInvoke(System.Action(_cleanup))
        else:
            _cleanup()
    except Exception:
        pass


def _notify_tray(title: str, message: str) -> None:
    if _TRAY_ICON is None:
        return
    try:
        import System
        import System.Windows.Forms as WinForms

        def _show():
            try:
                _TRAY_ICON.ShowBalloonTip(3500, title, message, WinForms.ToolTipIcon.Info)
            except Exception:
                pass

        native = getattr(_MAIN_WINDOW, "native", None) if _MAIN_WINDOW is not None else None
        if native is not None and getattr(native, "InvokeRequired", False):
            native.BeginInvoke(System.Action(_show))
        else:
            _show()
    except Exception:
        pass


def _run_headless_quick_clean() -> None:
    """Headless instant clean + boost triggered from Windows Desktop Right-Click Menu."""
    res = cleaner.quick_sweep_and_boost()
    lang = cleaner.load_settings().get("language", "ar")
    title = "SafoSweep — اكتمل التنظيف والتسريع!" if lang == "ar" else "SafoSweep — Quick Clean Complete!"
    body = (
        f"تم توفير {res['combined_formatted']} (رام {res['ram_after_percent']}%) وتنظيف DNS بنجاح!"
        if lang == "ar"
        else f"Freed {res['combined_formatted']} (RAM {res['ram_after_percent']}%) & flushed DNS!"
    )

    try:
        import pystray
        from PIL import Image

        logo_path = ASSETS_DIR / "safo_logo.png"
        img = Image.open(logo_path).convert("RGBA").resize((32, 32), Image.Resampling.LANCZOS)
        icon = pystray.Icon("SafoSweepQuick", img, "SafoSweep")

        def _notify_and_close(ic):
            ic.visible = True
            time.sleep(0.2)
            try:
                ic.notify(body, title)
            except Exception:
                pass
            time.sleep(3.5)
            ic.stop()

        icon.run(setup=_notify_and_close)
    except Exception:
        ctypes.windll.user32.MessageBoxW(0, body, title, 0x00000040)


def _ram_guard_loop() -> None:
    last_boost_ts = 0.0
    while True:
        time.sleep(35)
        try:
            st = cleaner.load_settings()
            if not st.get("auto_ram_guard", False):
                continue
            now = time.time()
            if now - last_boost_ts < 300:
                continue
            vm = psutil.virtual_memory()
            if vm.percent >= 85.0:
                res = cleaner.optimize_ram_and_network()
                last_boost_ts = now
                lang = st.get("language", "ar")
                if lang == "ar":
                    _notify_tray(
                        "SafoSweep — حماية الرام الذكية",
                        f"وصلت الرام إلى {vm.percent:.0f}% — تم تحرير {res['ram_freed_formatted']} تلقائياً!",
                    )
                else:
                    _notify_tray(
                        "SafoSweep — Auto RAM Guard",
                        f"RAM reached {vm.percent:.0f}% — automatically freed {res['ram_freed_formatted']}!",
                    )
        except Exception:
            pass


def _start_tray_icon(host_form) -> None:
    global _TRAY_ICON
    if _TRAY_ICON is not None or host_form is None:
        return
    try:
        import clr  # noqa: F401
        import System
        import System.Drawing as Drawing
        import System.Windows.Forms as WinForms

        def _create():
            global _TRAY_ICON
            if _TRAY_ICON is not None:
                return
            ico_path = ASSETS_DIR / "safo_icon.ico"
            if not ico_path.exists():
                return

            def on_show(_sender=None, _args=None):
                if _MAIN_WINDOW is not None:
                    try:
                        _MAIN_WINDOW.show()
                        _MAIN_WINDOW.restore()
                    except Exception:
                        pass

            def on_show_mini(_sender=None, _args=None):
                if _MINI_WINDOW is not None:
                    _MINI_WINDOW.show_capsule()

            def on_quick_boost(_sender=None, _args=None):
                def _job():
                    res = cleaner.quick_sweep_and_boost()
                    lang = cleaner.load_settings().get("language", "ar")
                    msg = (
                        f"تم توفير {res['combined_formatted']} وتنظيف DNS بنجاح!"
                        if lang == "ar"
                        else f"Freed {res['combined_formatted']} & flushed DNS!"
                    )
                    _notify_tray("SafoSweep", msg)

                threading.Thread(target=_job, daemon=True).start()

            def on_quit(_sender=None, _args=None):
                global _FORCE_QUIT
                _FORCE_QUIT = True
                try:
                    if _TRAY_ICON is not None:
                        _TRAY_ICON.Visible = False
                        _TRAY_ICON.Dispose()
                except Exception:
                    pass
                os._exit(0)

            menu = WinForms.ContextMenuStrip()
            item_open = WinForms.ToolStripMenuItem("فتح SafoSweep الكامل")
            item_open.Font = Drawing.Font(item_open.Font, Drawing.FontStyle.Bold)
            item_open.Click += System.EventHandler(on_show)

            item_mini = WinForms.ToolStripMenuItem("إظهار الكبسولة المصغّرة")
            item_mini.Click += System.EventHandler(on_show_mini)

            item_boost = WinForms.ToolStripMenuItem("تنظيف وتسريع فوري")
            item_boost.Click += System.EventHandler(on_quick_boost)

            item_quit = WinForms.ToolStripMenuItem("إنهاء البرنامج نهائياً")
            item_quit.Click += System.EventHandler(on_quit)

            menu.Items.Add(item_open)
            menu.Items.Add(item_mini)
            menu.Items.Add(item_boost)
            menu.Items.Add(WinForms.ToolStripSeparator())
            menu.Items.Add(item_quit)

            tray = WinForms.NotifyIcon()
            tray.Icon = Drawing.Icon(str(ico_path))
            tray.Text = "SafoSweep — by Safo AI"
            tray.ContextMenuStrip = menu
            tray.DoubleClick += System.EventHandler(on_show)
            tray.Visible = True
            _TRAY_ICON = tray

        if getattr(host_form, "InvokeRequired", False):
            host_form.BeginInvoke(System.Action(_create))
        else:
            _create()
    except Exception:
        pass


def _start_server(port: int):
    import logging

    logging.getLogger("werkzeug").setLevel(logging.ERROR)
    app.run(host="127.0.0.1", port=port, debug=False, use_reloader=False, threaded=True)


def _find_free_port() -> int:
    import socket

    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def _wait_for_server(port: int, timeout: float = 3.0) -> None:
    import socket

    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            with socket.create_connection(("127.0.0.1", port), timeout=0.15):
                return
        except OSError:
            time.sleep(0.03)


def main():
    global _MAIN_WINDOW, _MINI_WINDOW, _TRAY_HINT_SHOWN

    if "--quick-clean" in sys.argv:
        _run_headless_quick_clean()
        return

    if not _acquire_single_instance_or_focus():
        return

    port = _find_free_port()
    try:
        _PORT_FILE.parent.mkdir(parents=True, exist_ok=True)
        _PORT_FILE.write_text(str(port), encoding="utf-8")
    except Exception:
        pass
    server_thread = threading.Thread(target=_start_server, args=(port,), daemon=True)
    server_thread.start()
    _wait_for_server(port)

    threading.Thread(target=_ram_guard_loop, daemon=True).start()

    url = f"http://127.0.0.1:{port}/"
    mini_url = f"http://127.0.0.1:{port}/mini.html"

    if "--web" in sys.argv:
        print(f"SafoSweep running at {url}")
        webbrowser.open(url)
        try:
            server_thread.join()
        except KeyboardInterrupt:
            pass
        return

    try:
        import webview

        icon_path = ASSETS_DIR / "safo_icon.ico"
        window = webview.create_window(
            title="SafoSweep — by Safo AI",
            url=url,
            width=940,
            height=610,
            min_size=(800, 530),
            hidden=True,
            background_color="#07070C",
        )
        _MAIN_WINDOW = window

        def _expand_from_mini():
            try:
                window.show()
                window.restore()
            except Exception:
                pass

        capsule = mini_widget.NativeMiniCapsule(ASSETS_DIR, _expand_from_mini)
        _MINI_WINDOW = capsule

        shown = {"done": False}

        def _reveal():
            if not shown["done"]:
                shown["done"] = True
                try:
                    window.show()
                    if getattr(window, "native", None) is not None:
                        capsule.create_on_ui_thread(window.native)
                        _start_tray_icon(window.native)
                except Exception:
                    pass

        def _on_closing():
            global _TRAY_HINT_SHOWN
            if _FORCE_QUIT:
                _stop_tray_icon()
                return True
            st = cleaner.load_settings()
            if st.get("mini_widget_on_close", True):
                threading.Timer(0.05, lambda: (window.hide(), capsule.show_capsule())).start()
                return False
            if st.get("minimize_to_tray", False) and _TRAY_ICON is not None:
                threading.Timer(0.05, window.hide).start()
                if not _TRAY_HINT_SHOWN:
                    _TRAY_HINT_SHOWN = True
                    lang = st.get("language", "ar")
                    msg = (
                        "البرنامج ما زال يعمل بهدوء بجانب الساعة."
                        if lang == "ar"
                        else "SafoSweep is still running in the system tray."
                    )
                    _notify_tray("SafoSweep", msg)
                return False
            _stop_tray_icon()
            os._exit(0)

        window.events.loaded += _reveal
        window.events.closing += _on_closing
        threading.Timer(1.2, _reveal).start()

        webview.start(
            icon=str(icon_path) if icon_path.exists() else None,
            debug=False,
        )
    except Exception as exc:
        print(f"PyWebView fallback to browser: {exc}")
        webbrowser.open(url)
        try:
            server_thread.join()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
