// Safo AI Cleaner v3.0 — Multi-Page, Ultra-Light (<1GB RAM) & Articulated Pixel-Art Engine

const I18N = {
  ar: {
    nav_hub: "الرئيسية",
    nav_home: "تنظيف الملفات",
    nav_boost: "تسريع الجهاز",
    nav_startup: "بدء التشغيل",
    nav_space: "تحليل المساحة",
    nav_log: "السجل",
    nav_settings: "الإعدادات",
    hub_ready: "جاهز للاستخدام",
    hub_welcome: "مرحباً بك في SafoSweep",
    hub_tagline: "أداة ذكية لتنظيف وتسريع جهازك بكل سهولة!",
    pil_fast: "أداء أسرع",
    pil_stable: "أكثر استقراراً",
    pil_clean: "جهاز أنظف",
    hub_click_hint: "اضغط هنا لفحص جهازك",
    hub_start_scan: "بدء فحص الجهاز الآن",
    profile_auto_badge: "ضبط تلقائي ذكي",
    profile_manual_badge: "ضبط يدوي",
    dp_title: "التعرف التلقائي على الجهاز وضبط الإعدادات",
    dp_sub: "يتعرف البرنامج تلقائياً على مواصفات جهازك ويختار أفضل إعدادات أداء",
    dp_system: "النظام",
    tier_high: "جهاز قوي • أداء كامل",
    tier_mid: "جهاز متوسط • متوازن",
    tier_low: "جهاز خفيف • وضع التوفير",
    health_title: "حالة الجهاز",
    health_good: "أداء ممتاز",
    health_mid: "أداء جيد",
    health_storage: "التخزين",
    qc_clean_title: "تنظيف الملفات",
    qc_clean_desc: "إزالة الملفات المؤقتة والكاش",
    qc_boost_title: "تسريع الجهاز",
    qc_boost_desc: "تحسين الرام وكاش الشبكة",
    qc_startup_title: "إدارة بدء التشغيل",
    qc_startup_desc: "تعطيل البرامج غير الضرورية",
    qc_space_title: "تحليل المساحة",
    qc_space_desc: "معرفة الملفات الكبيرة",
    startup_title: "إدارة برامج بدء التشغيل",
    startup_sub: "عطّل البرامج غير الضرورية التي تبطئ إقلاع الويندوز",
    btn_refresh: "تحديث القائمة",
    space_title: "تحليل المساحة والملفات الكبيرة",
    space_sub: "اعرف أكثر المجلدات والملفات استهلاكاً لمساحة القرص",
    btn_analyze_space: "بدء تحليل المساحة",
    large_files_title: "أكبر الملفات على جهازك (+5 MB)",
    space_empty_hint: "اضغط \"بدء تحليل المساحة\" لعرض أكبر الملفات.",
    btn_open_loc: "فتح الموقع",
    theme_emerald: "أخضر",
    home_title: "منظّف الكاش الذكي",
    home_sub: "تنظيف سريع وآمن لملفات الكاش المؤقتة بدون المساس بملفاتك",
    boost_title: "تسريع الجهاز والأداء",
    boost_sub: "مراقبة حية للموارد + تحرير الرام وتنظيف كاش الشبكة DNS",
    turbo_card_title: "تسريع الرام + تنظيف DNS",
    turbo_card_desc: "يحرر الذاكرة العالقة في البرامج المفتوحة ويمسح كاش DNS القديم لتسريع التصفح والألعاب.",
    log_title: "سجل العمليات",
    log_sub: "تفاصيل جميع عمليات الفحص والتنظيف والتسريع",
    clear_log: "مسح السجل",
    settings_title: "الإعدادات وقناة سيفو",
    settings_sub: "خصّص أداء البرنامج ليناسب جهازك",
    yt_btn: "زيارة القناة",
    about_desc: "مبرمج ومطوّر هذا البرنامج • اشترك بالقناة لكل جديد بالذكاء الاصطناعي والبرمجة",
    set_theme: "مظهر البرنامج (الألوان)",
    set_theme_desc: "اختر بين الوضع الليلي أو الرمادي أو النهاري",
    theme_dark: "ليلي",
    theme_gray: "رمادي",
    theme_light: "نهاري",
    updates_title: "تحديثات البرنامج",
    updates_current: "الإصدار الحالي: v1.0.0 — SafoSweep",
    btn_check_update: "فحص التحديثات",
    checking_update: "جاري الفحص...",
    up_to_date: (ver, at) => `أنت تستخدم أحدث إصدار (v${ver}) • آخر فحص: ${at}`,
    cpu_sub: "الاستهلاك الحالي",
    boost_modules_title: "وحدات التسريع النشطة",
    mod_ram_title: "تحرير الذاكرة العالقة (RAM Trim)",
    mod_ram_desc: "يفرّغ المساحة غير المستخدمة من البرامج المفتوحة فوراً",
    mod_dns_title: "تنظيف كاش الشبكة (DNS Flush)",
    mod_dns_desc: "يمسح عناوين DNS القديمة لتحسين سرعة استجابة الإنترنت",
    mod_ready: "جاهز",
    set_ultralight: "وضع الأجهزة الضعيفة جداً (أقل من 1 جيجا رام)",
    set_ultralight_desc: "يقلل استهلاك المعالج والرام لأقصى درجة مع الحفاظ على سرعة التنظيف",
    set_autoscan: "الفحص التلقائي عند فتح البرنامج",
    set_autoscan_desc: "معطّل افتراضياً لتتمكن من استكشاف البرنامج براحتك",
    set_sound: "المؤثرات الصوتية التفاعلية",
    set_sound_desc: "أصوات خفيفة عند الفحص والكنس والانتهاء",
    set_motion: "تأثيرات الموشن جرافيك والبارتكلز",
    set_motion_desc: "حلقات الهولوجرام والغبار والشرارات حول شخصية سيفو",
    set_confirm_bin: "تأكيد قبل إفراغ سلة المحذوفات",
    set_confirm_bin_desc: "إظهار رسالة تأكيد قبل حذف ملفات السلة نهائياً",
    set_tray: "التصغير بجانب الساعة عند الإغلاق (System Tray)",
    set_tray_desc: "يبقى البرنامج يعمل بهدوء بجانب الساعة للوصول السريع بدون إغلاقه",
    btn_mini_mode: "وضع الكبسولة",
    set_mini_close: "إظهار الكبسولة العائمة المصغّرة عند الإغلاق",
    set_mini_close_desc: "تظهر أداة صغيرة عائمة لتسريع الرام وتنظيف الكاش بضغطة زر بدون فتح البرنامج",
    set_ctx_menu: "أمر التنظيف السريع في كليك يمين لسطح المكتب",
    set_ctx_menu_desc: "يضيف خيار \"SafoSweep — تنظيف وتسريع فوري\" لقائمة الزر الأيمن على سطح المكتب",
    set_ram_guard: "حماية الرام التلقائية (فوق 85%)",
    set_ram_guard_desc: "يحرر الرام تلقائياً ويرسل إشعاراً إذا تجاوز استهلاك الذاكرة 85%",
    wl_title: "قائمة الاستثناءات (Whitelist)",
    wl_desc: "اضغط على أي برنامج أو أضف مجلداً لاستثنائه وحمايته من مسح الكاش",
    wl_add_folder: "+ إضافة مجلد",
    update_found: (ver) => `يتوفر إصدار جديد (v${ver}) — اضغط للتحميل!`,
    btn_download_update: (ver) => `تحميل v${ver}`,
    set_admin_btn: "تشغيل كمسؤول (Admin)",
    set_reset_btn: "تصفير إحصائيات التنظيف",
    set_quit_btn: "إنهاء البرنامج نهائياً (إغلاق كامل)",
    btn_scan: "فحص",
    btn_clean: "تنظيف الآن",
    btn_boost: "بدء التسريع الآن (Turbo Boost)",
    cpu_label: "المعالج CPU",
    ram_label: "الذاكرة RAM",
    disk_label: "القرص C:",
    lifetime_label: "إجمالي التنظيف",
    cat_title: "عناصر الكاش المؤقتة",
    select_all: "تحديد الكل",
    deselect_all: "إلغاء الكل",
    ready_label: "في انتظار اختيارك...",
    unscanned: "لم يُفحص",
    admin_yes: "وضع المسؤول",
    admin_no: "وضع قياسي",
    state_idle: "جاهز للاستكشاف",
    state_scan: "جاري الفحص...",
    state_sweep: "سيفو يكنس الكاش الآن",
    state_victory: "تم التنظيف بنجاح",
    speech_idle: "أهلاً بك! أنا سيفو — تصفّح الخيارات براحتك واضغط \"فحص\" وقت ما تكون جاهز.",
    speech_scan: "جاري فحص ملفات الكاش المؤقتة بالعدسة الذكية...",
    speech_sweep: "يلا نكنس الكاش! قاعد أمسح الملفات المؤقتة عشان جهازك يصير خفيف وسريع.",
    tips: [
      "نصيحة سيفو: نظّف الكاش مرة أسبوعياً عشان الويندوز يظل خفيف وسريع.",
      "إذا جهازك ضعيف (أقل من 1 جيجا رام) فعّل وضع الأجهزة الضعيفة من الإعدادات.",
      "تنظيف كاش المتصفحات آمن تماماً وما بيمسح كلمات المرور ولا المفضلة.",
      "جرّب صفحة تسريع الجهاز لتحرير الرام وتنظيف كاش الشبكة DNS.",
    ],
    files_word: "ملف",
    free_word: "متاح",
    runs_word: "عمليات",
    welcome_log: "تم تشغيل SafoSweep v1.0.0 — جاهز للاستكشاف.",
    scan_done_log: (size, files) => `انتهى الفحص: تم العثور على ${size} (${files} ملف مؤقت).`,
    clean_done_log: (size, files) => `تم التنظيف بنجاح: توفير ${size} وحذف ${files} ملف مؤقت.`,
    boost_done_log: (ram, procs, dns) =>
      `تسريع النظام: تحرير ${ram} من الرام (${procs} عملية)${dns ? " + تنظيف DNS" : ""}.`,
    select_one_warn: "اختر فئة واحدة على الأقل للتنظيف.",
    confirm_bin_msg: "هل أنت متأكد من إفراغ سلة المحذوفات نهائياً؟",
    stats_reset_log: "تم تصفير إحصائيات التنظيف بنجاح.",
    already_admin_log: "البرنامج يعمل بالفعل بصلاحيات المسؤول.",
  },
  en: {
    nav_hub: "Home",
    nav_home: "File Cleaner",
    nav_boost: "PC Boost",
    nav_startup: "Startup Apps",
    nav_space: "Space Analyzer",
    nav_log: "Activity Log",
    nav_settings: "Settings",
    hub_ready: "Ready to Use",
    hub_welcome: "Welcome to SafoSweep",
    hub_tagline: "Smart utility to clean and speed up your PC effortlessly!",
    pil_fast: "Faster PC",
    pil_stable: "More Stable",
    pil_clean: "Cleaner Drive",
    hub_click_hint: "Click here to scan your PC",
    hub_start_scan: "Scan PC Now",
    profile_auto_badge: "Smart Auto-Tune",
    profile_manual_badge: "Manual Mode",
    dp_title: "Auto Hardware Detection & Smart Tuning",
    dp_sub: "Automatically detects your PC specs and applies optimal settings",
    dp_system: "System",
    tier_high: "High-Spec • Full FX",
    tier_mid: "Mid-Spec • Balanced",
    tier_low: "Low-Spec • Ultra Light",
    health_title: "PC Health",
    health_good: "Excellent",
    health_mid: "Good",
    health_storage: "Storage",
    qc_clean_title: "File Cleaner",
    qc_clean_desc: "Remove temp files & cache",
    qc_boost_title: "PC Boost",
    qc_boost_desc: "Optimize RAM & flush DNS",
    qc_startup_title: "Startup Manager",
    qc_startup_desc: "Disable unnecessary startup apps",
    qc_space_title: "Space Analyzer",
    qc_space_desc: "Find large files easily",
    startup_title: "Startup Apps Manager",
    startup_sub: "Disable unnecessary apps that slow down Windows boot",
    btn_refresh: "Refresh",
    space_title: "Disk Space & Large Files",
    space_sub: "Discover which folders and files use the most space",
    btn_analyze_space: "Analyze Space",
    large_files_title: "Largest Files (+5 MB)",
    space_empty_hint: "Click Analyze Space to list your largest files.",
    btn_open_loc: "Open Folder",
    theme_emerald: "Emerald",
    home_title: "Smart Cache Cleaner",
    home_sub: "Fast & safe cleanup for temporary cache without touching personal files",
    boost_title: "PC Boost & Performance",
    boost_sub: "Live resource monitor + RAM working-set optimizer & DNS flush",
    turbo_card_title: "Turbo RAM + DNS Flush",
    turbo_card_desc: "Frees unused RAM from running apps and clears stale DNS entries for snappier browsing & gaming.",
    log_title: "Activity Log",
    log_sub: "History of all scans, cleanups, and boost operations",
    clear_log: "Clear Log",
    settings_title: "Settings & Safo AI",
    settings_sub: "Customize performance to match your PC",
    yt_btn: "Visit Channel",
    about_desc: "Creator & developer of this tool • Subscribe for AI & coding projects",
    set_theme: "App Theme",
    set_theme_desc: "Switch between Dark, Gray, or Light appearance",
    theme_dark: "Dark",
    theme_gray: "Gray",
    theme_light: "Light",
    updates_title: "App Updates",
    updates_current: "Current version: v1.0.0 — SafoSweep",
    btn_check_update: "Check Updates",
    checking_update: "Checking...",
    up_to_date: (ver, at) => `You're on the latest version (v${ver}) • Checked: ${at}`,
    cpu_sub: "Current load",
    boost_modules_title: "Active Boost Modules",
    mod_ram_title: "RAM Working-Set Trim",
    mod_ram_desc: "Reclaims unused memory from running apps immediately",
    mod_dns_title: "Network DNS Flush",
    mod_dns_desc: "Clears stale DNS records for snappier browsing",
    mod_ready: "Ready",
    set_ultralight: "Ultra-Light Mode (< 1 GB RAM PCs)",
    set_ultralight_desc: "Minimizes CPU & RAM usage for older hardware while keeping full cleaning speed",
    set_autoscan: "Auto-scan on startup",
    set_autoscan_desc: "Disabled by default so you can explore the app freely",
    set_sound: "Interactive Sound Effects",
    set_sound_desc: "Subtle feedback sounds during scan and cleanup",
    set_motion: "Motion Graphics & Particles",
    set_motion_desc: "Holographic rings, sweeping dust, and sparks around Safo",
    set_confirm_bin: "Confirm before emptying Recycle Bin",
    set_confirm_bin_desc: "Ask before permanently deleting Recycle Bin files",
    set_tray: "Minimize to System Tray on Close",
    set_tray_desc: "Keep SafoSweep running quietly near the clock for quick access",
    btn_mini_mode: "Mini Widget",
    set_mini_close: "Show Floating Mini Widget on Close",
    set_mini_close_desc: "Leaves a compact floating capsule for 1-click RAM & cache boost without opening the app",
    set_ctx_menu: "Desktop Right-Click Quick Clean",
    set_ctx_menu_desc: "Adds 'SafoSweep — Instant Clean & Boost' to your Windows Desktop context menu",
    set_ram_guard: "Auto RAM Guard (> 85%)",
    set_ram_guard_desc: "Automatically frees RAM and notifies you when memory exceeds 85%",
    wl_title: "Exclusions (Whitelist)",
    wl_desc: "Toggle any app or add a folder to protect its cache from cleanup",
    wl_add_folder: "+ Add Folder",
    update_found: (ver) => `New version available (v${ver}) — click to download!`,
    btn_download_update: (ver) => `Download v${ver}`,
    set_admin_btn: "Relaunch as Admin",
    set_reset_btn: "Reset Lifetime Stats",
    set_quit_btn: "Exit SafoSweep Completely",
    btn_scan: "Scan",
    btn_clean: "Clean Now",
    btn_boost: "Start Turbo Boost",
    cpu_label: "CPU Usage",
    ram_label: "Memory RAM",
    disk_label: "Drive C:",
    lifetime_label: "Total Cleaned",
    cat_title: "Temporary Cache Categories",
    select_all: "Select All",
    deselect_all: "Deselect All",
    ready_label: "Waiting for your action...",
    unscanned: "Not scanned",
    admin_yes: "Admin Mode",
    admin_no: "Standard",
    state_idle: "Ready to Explore",
    state_scan: "Scanning...",
    state_sweep: "Safo is Sweeping",
    state_victory: "Cleaned!",
    speech_idle: "Welcome! I'm Safo — explore freely and hit Scan whenever you're ready.",
    speech_scan: "Scanning temporary cache folders with the smart scanner...",
    speech_sweep: "Sweeping away heavy temp files so your PC runs light and fast.",
    tips: [
      "Safo Tip: Clean temporary cache weekly to keep Windows snappy.",
      "Running on a low-end PC (<1GB RAM)? Enable Ultra-Light Mode in Settings.",
      "Browser cache cleanup is 100% safe — passwords and bookmarks stay untouched.",
      "Try the Boost PC page to free RAM and flush DNS cache.",
    ],
    files_word: "files",
    free_word: "Free",
    runs_word: "runs",
    welcome_log: "SafoSweep v1.0.0 ready — explore freely.",
    scan_done_log: (size, files) => `Scan complete: Found ${size} (${files} temp files).`,
    clean_done_log: (size, files) => `Cleanup complete: Freed ${size} (${files} temp files removed).`,
    boost_done_log: (ram, procs, dns) =>
      `System Boost: Freed ${ram} RAM (${procs} processes)${dns ? " + DNS flushed" : ""}.`,
    select_one_warn: "Select at least one category to clean.",
    confirm_bin_msg: "Are you sure you want to permanently empty the Recycle Bin?",
    stats_reset_log: "Lifetime cleanup statistics reset.",
    already_admin_log: "App is already running as Administrator.",
  },
};

const CATEGORY_SVGS = {
  temp: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M3 5.5L10.5 4.4V11.3H3V5.5Z" fill="#38BDF8"/><path d="M11.7 4.2L21 3V11.3H11.7V4.2Z" fill="#38BDF8"/><path d="M3 12.5H10.5V19.4L3 18.3V12.5Z" fill="#0EA5E9"/><path d="M11.7 12.5H21V21L11.7 19.6V12.5Z" fill="#0EA5E9"/></svg>`,
  browser: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" stroke="#FF7B1A" stroke-width="1.8"/><circle cx="12" cy="12" r="3.5" fill="#38BDF8"/><path d="M12 8.5H20.5" stroke="#22C55E" stroke-width="1.8" stroke-linecap="round"/><path d="M8.9 13.8L4.6 6.4" stroke="#EF4444" stroke-width="1.8" stroke-linecap="round"/><path d="M15.1 13.8L10.8 21.1" stroke="#FACC15" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  apps: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="8" height="8" rx="2" fill="#818CF8"/><rect x="13" y="3" width="8" height="8" rx="2" fill="#22C55E"/><rect x="3" y="13" width="8" height="8" rx="2" fill="#38BDF8"/><rect x="13" y="13" width="8" height="8" rx="2" fill="#FF6B00"/></svg>`,
  dev: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFB000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4" width="19" height="16" rx="3"/><polyline points="7 9.5 10 12 7 14.5"/><line x1="12.5" y1="14.5" x2="17" y2="14.5"/></svg>`,
  trash: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F87171" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>`,
};

const MINI_BRAND_BADGES = {
  browser: `<span class="app-mini-badges"><svg width="11" height="11" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#EA4335"/><circle cx="12" cy="12" r="4.5" fill="#4285F4" stroke="#fff" stroke-width="1.5"/></svg><svg width="11" height="11" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#0078D7"/></svg><svg width="11" height="11" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#FF7139"/></svg></span>`,
  apps: `<span class="app-mini-badges"><svg width="11" height="11" viewBox="0 0 24 24"><rect width="20" height="16" x="2" y="4" rx="5" fill="#5865F2"/></svg><svg width="11" height="11" viewBox="0 0 24 24"><path d="M17 3l4 2v14l-4 2-9-7-4 3-2-1.5L6.5 12 2 8.5 4 7l4 3 9-7z" fill="#007ACC"/></svg><svg width="11" height="11" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#1DB954"/></svg></span>`,
};

let settings = {
  language: "ar",
  theme: "dark",
  auto_scan: false,
  sound_fx: true,
  motion_fx: true,
  ultra_light: false,
  confirm_recycle: false,
};

let boostActiveAnim = false;
let boostDoneAnim = false;
let boostParticles = [];
let warpStreaks = [];
let floatingScanIcons = [];

// Preload storm icons: category SVGs (with required xmlns so they actually render as images)
// + REAL native Windows file-type icons extracted from the system (.tmp, .log, .zip, .exe ...)
const SCAN_ICON_IMAGES = {};
Object.entries(CATEGORY_SVGS).forEach(([key, svgMarkup]) => {
  let markup = svgMarkup.trim();
  if (!markup.includes("xmlns=")) {
    markup = markup.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
  }
  const img = new Image();
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(markup);
  SCAN_ICON_IMAGES[key] = img;
});

["tmp", "log", "dmp", "zip", "exe", "dll", "db", "txt", "json", "ini", "png", "mp4"].forEach((ext) => {
  const img = new Image();
  img.src = `/api/icon?path=${encodeURIComponent("cache_file." + ext)}`;
  SCAN_ICON_IMAGES[`win_${ext}`] = img;
});

function pickStormIconKey() {
  // Only pick icons that have actually loaded successfully
  const ready = Object.keys(SCAN_ICON_IMAGES).filter((k) => {
    const im = SCAN_ICON_IMAGES[k];
    return im.complete && im.naturalWidth > 0;
  });
  if (ready.length === 0) return null;
  return ready[Math.floor(Math.random() * ready.length)];
}

function spawnFloatingScanIcon(iconKey) {
  if (!settings.motion_fx) return;
  const key = iconKey && SCAN_ICON_IMAGES[iconKey]?.naturalWidth > 0 ? iconKey : pickStormIconKey();
  if (!key) return;
  // Spawn from left/right storm edges, carried by turbulent wind across the stage
  const fromLeft = Math.random() < 0.5;
  const x = fromLeft ? -18 : 298;
  const y = 32 + Math.random() * 165;
  floatingScanIcons.push({
    key,
    x,
    y,
    vx: fromLeft ? 2.6 + Math.random() * 2.4 : -(2.6 + Math.random() * 2.4),
    vy: (Math.random() - 0.5) * 1.4,
    rot: (Math.random() - 0.5) * 0.5,
    vRot: (Math.random() - 0.5) * 0.08,
    wavePhase: Math.random() * Math.PI * 2,
    size: 28 + Math.random() * 8,
    life: 1.0,
  });
  if (floatingScanIcons.length > 14) floatingScanIcons.shift();
}

let currentLang = "ar";
let activePage = "hub";
let categoriesData = [];
let selectedIds = new Set(["windows_temp", "browser_cache", "app_cache", "recycle_bin"]);
let busy = false;
let tipIdx = 0;
let telemetryTimer = null;

// ===================== SUBTLE SOUND FX =====================
let audioCtx = null;
function playTone(freq, duration = 0.08, type = "sine", vol = 0.045) {
  if (!settings.sound_fx) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (_e) {}
}

function playVictoryChime() {
  if (!settings.sound_fx) return;
  [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
    setTimeout(() => playTone(f, 0.12, "triangle", 0.045), idx * 70);
  });
}

// ===================== ARTICULATED PIXEL-ART ENGINE (30 FPS / LOW RAM) =====================
const canvas = document.getElementById("safoCanvas");
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;

const sprites = {
  idle: new Image(),
  idle_blink: new Image(),
  idle_talk: new Image(),
  scan: new Image(),
  scan_2: new Image(),
  scan_blink: new Image(),
  sweep: new Image(),
  sweep_2: new Image(),
  sweep_blink: new Image(),
  victory: new Image(),
  victory_2: new Image(),
  boost: new Image(),
};
sprites.idle.src = "/assets/safo_idle.png";
sprites.idle_blink.src = "/assets/safo_idle_blink.png";
sprites.idle_talk.src = "/assets/safo_idle_talk.png";
sprites.scan.src = "/assets/safo_scan.png";
sprites.scan_2.src = "/assets/safo_scan_2.png";
sprites.scan_blink.src = "/assets/safo_scan_blink.png";
sprites.sweep.src = "/assets/safo_sweep.png";
sprites.sweep_2.src = "/assets/safo_sweep_2.png";
sprites.sweep_blink.src = "/assets/safo_sweep_blink.png";
sprites.victory.src = "/assets/safo_victory.png";
sprites.victory_2.src = "/assets/safo_victory_2.png";
sprites.boost.src = "/assets/safo_boost.png";

let mascotState = "idle"; // idle | scan | sweep | victory
let animTime = 0;
let lastFrameTs = 0;
let isBlinking = false;
let nextBlinkAt = performance.now() + 2600;
let blinkEndAt = 0;
let talkUntil = 0;
let activeScanningCatId = null;

let particles = [];
let junkBlocks = [];
let shockwaves = [];

function addShockwave(x, y, color = "#ff7b1a", maxR = 72) {
  if (!settings.motion_fx || settings.ultra_light) return;
  shockwaves.push({ x, y, r: 8, maxR, color, alpha: 0.85 });
}

function spawnParticles(mode) {
  if (!settings.motion_fx || settings.ultra_light) return;
  if (particles.length > 36) return; // Hard memory cap for low-RAM PCs

  if (mode === "sweep") {
    for (let i = 0; i < 2; i++) {
      particles.push({
        x: 92 + Math.random() * 32,
        y: 194 + Math.random() * 14,
        vx: -2.0 - Math.random() * 2.5,
        vy: -1.1 - Math.random() * 2.0,
        size: 4,
        color: ["#ff5500", "#ffb000", "#ffe082", "#cbd5e1"][Math.floor(Math.random() * 4)],
        life: 1.0,
        decay: 0.04,
      });
    }
    if (Math.random() < 0.25 && junkBlocks.length < 6) {
      junkBlocks.push({
        x: 96 + Math.random() * 24,
        y: 186 + Math.random() * 18,
        vx: -2.6 - Math.random() * 1.8,
        vy: -2.2 - Math.random() * 1.4,
        label: ["TMP", "CACHE", "LOG", "JUNK"][Math.floor(Math.random() * 4)],
        life: 1.0,
      });
    }
  } else if (mode === "victory") {
    particles.push({
      x: 50 + Math.random() * 180,
      y: 18 + Math.random() * 35,
      vx: (Math.random() - 0.5) * 1.8,
      vy: 1.2 + Math.random() * 1.6,
      size: 5,
      color: ["#ff5500", "#ffb000", "#22c55e", "#38bdf8", "#ffffff"][Math.floor(Math.random() * 5)],
      life: 1.0,
      decay: 0.025,
    });
  } else if (mode === "idle" && Math.random() < 0.22) {
    // Rising spark directly from Safo's glowing broom tip on the right side
    particles.push({
      x: 175 + Math.random() * 20,
      y: 195 + Math.random() * 12,
      vx: (Math.random() - 0.5) * 0.5,
      vy: -0.9 - Math.random() * 0.9,
      size: 3,
      color: Math.random() > 0.5 ? "#ff5500" : "#ffb000",
      life: 0.9,
      decay: 0.028,
    });
  }
}

function drawToolAnimations(cx, cy, offsetX, offsetY) {
  if (settings.ultra_light) return;

  if (mascotState === "idle") {
    // Pulsing energy glow on broom top & bristles
    const pulse = 0.45 + 0.35 * Math.sin(animTime * 3.2);
    ctx.fillStyle = `rgba(255, 160, 0, ${pulse * 0.35})`;
    ctx.beginPath();
    ctx.arc(cx + 49 + offsetX, cy - 35 + offsetY, 9 + Math.sin(animTime * 3.2) * 2, 0, Math.PI * 2);
    ctx.fill();
  } else if (mascotState === "scan") {
    // Holographic reticle & projecting laser cone right from Safo's orange magnifying glass!
    const lensX = cx + 44 + offsetX;
    const lensY = cy - 42 + offsetY;

    // Projecting translucent radar cone
    const sweepAngle = Math.sin(animTime * 3.2) * 0.32;
    ctx.save();
    ctx.translate(lensX, lensY);
    ctx.rotate(sweepAngle);
    const coneGrad = ctx.createLinearGradient(0, 0, 85, 0);
    coneGrad.addColorStop(0, "rgba(255, 176, 0, 0.45)");
    coneGrad.addColorStop(1, "rgba(255, 176, 0, 0)");
    ctx.fillStyle = coneGrad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(82, -26);
    ctx.lineTo(82, 26);
    ctx.closePath();
    ctx.fill();

    // Rotating pixel reticle on the lens
    ctx.rotate(animTime * 1.4);
    ctx.strokeStyle = "rgba(255, 240, 170, 0.85)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  } else if (mascotState === "sweep") {
    // Animated glowing orange sweep trail arc right beneath the broom bristles!
    const cycle = Math.sin(animTime * 5.2);
    const bristleX = cx - 42 + offsetX;
    const bristleY = cy + 68 + offsetY;
    ctx.save();
    ctx.strokeStyle = `rgba(255, 145, 0, ${0.4 + Math.abs(cycle) * 0.45})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(bristleX + 10, bristleY - 4, 24, Math.PI * 0.65, Math.PI * 1.15);
    ctx.stroke();
    ctx.restore();
  }
}

function getThemePalette() {
  if (settings.theme === "emerald") {
    return {
      ring1: "rgba(16, 185, 129, 0.34)",
      ring2: "rgba(52, 211, 153, 0.45)",
      floor: "rgba(16, 185, 129, 0.2)",
      spark1: "#10b981",
      spark2: "#34d399",
    };
  }
  if (settings.theme === "gray") {
    return {
      ring1: "rgba(148, 163, 184, 0.36)",
      ring2: "rgba(203, 213, 225, 0.45)",
      floor: "rgba(148, 163, 184, 0.2)",
      spark1: "#94a3b8",
      spark2: "#cbd5e1",
    };
  }
  if (settings.theme === "light") {
    return {
      ring1: "rgba(234, 88, 12, 0.28)",
      ring2: "rgba(194, 65, 12, 0.36)",
      floor: "rgba(234, 88, 12, 0.16)",
      spark1: "#ea580c",
      spark2: "#d97706",
    };
  }
  return {
    ring1: "rgba(255, 110, 0, 0.25)",
    ring2: "rgba(255, 176, 0, 0.35)",
    floor: "rgba(255, 85, 0, 0.16)",
    spark1: "#ff5500",
    spark2: "#ffb000",
  };
}

function drawBoostCanvas(now) {
  const bCanvas = document.getElementById("boostCanvas");
  if (!bCanvas) return;
  const bCtx = bCanvas.getContext("2d");
  bCtx.imageSmoothingEnabled = false;

  const targetFps = settings.ultra_light ? 15 : 30;
  if (now - lastFrameTs < 1000 / targetFps) return;
  lastFrameTs = now;

  const pal = getThemePalette();
  animTime += boostActiveAnim ? 0.28 : boostDoneAnim ? 0.14 : 0.07;
  bCtx.clearRect(0, 0, bCanvas.width, bCanvas.height);

  const cx = 140;
  const cy = 118;

  // 1. Cyber Cave / Hyper-Speed Warp Tunnel Background
  if (settings.motion_fx && !settings.ultra_light) {
    // Perspective radial grid lines
    const rayCount = 12;
    bCtx.save();
    bCtx.translate(cx, cy);
    for (let i = 0; i < rayCount; i++) {
      const ang = (i / rayCount) * Math.PI * 2 + animTime * (boostActiveAnim ? 0.45 : 0.08);
      bCtx.strokeStyle = boostActiveAnim
        ? "rgba(56, 189, 248, 0.22)"
        : boostDoneAnim
        ? "rgba(34, 197, 94, 0.18)"
        : "rgba(255, 255, 255, 0.05)";
      bCtx.lineWidth = boostActiveAnim ? 1.8 : 1;
      bCtx.beginPath();
      bCtx.moveTo(Math.cos(ang) * 28, Math.sin(ang) * 28);
      bCtx.lineTo(Math.cos(ang) * 165, Math.sin(ang) * 165);
      bCtx.stroke();
    }
    bCtx.restore();

    // Warp Speed Streaks radiating outward from behind Safo
    const spawnChance = boostActiveAnim ? 0.95 : boostDoneAnim ? 0.45 : 0.18;
    if (Math.random() < spawnChance && warpStreaks.length < 32) {
      const ang = Math.random() * Math.PI * 2;
      warpStreaks.push({
        ang,
        dist: 18 + Math.random() * 20,
        speed: boostActiveAnim ? 5.5 + Math.random() * 4.5 : boostDoneAnim ? 2.8 + Math.random() * 2 : 1.3 + Math.random(),
        len: boostActiveAnim ? 22 : 10,
        col: boostActiveAnim
          ? Math.random() > 0.4
            ? "#38bdf8"
            : "#ffffff"
          : boostDoneAnim
          ? "#34d399"
          : pal.spark2,
      });
    }

    for (let i = warpStreaks.length - 1; i >= 0; i--) {
      const s = warpStreaks[i];
      s.dist += s.speed;
      if (s.dist > 175) {
        warpStreaks.splice(i, 1);
        continue;
      }
      const x1 = cx + Math.cos(s.ang) * s.dist;
      const y1 = cy + Math.sin(s.ang) * s.dist;
      const x2 = cx + Math.cos(s.ang) * (s.dist + s.len);
      const y2 = cy + Math.sin(s.ang) * (s.dist + s.len);
      bCtx.strokeStyle = s.col;
      bCtx.globalAlpha = Math.max(0, 1 - s.dist / 175);
      bCtx.lineWidth = boostActiveAnim ? 2 : 1.3;
      bCtx.beginPath();
      bCtx.moveTo(x1, y1);
      bCtx.lineTo(x2, y2);
      bCtx.stroke();
    }
    bCtx.globalAlpha = 1;
  }

  // 2. Rotating Turbo Reactor Turbine Rings
  bCtx.save();
  bCtx.translate(cx, cy);
  bCtx.rotate(animTime * (boostActiveAnim ? 1.6 : 0.35));
  bCtx.strokeStyle = boostActiveAnim
    ? "rgba(56, 189, 248, 0.85)"
    : boostDoneAnim
    ? "rgba(34, 197, 94, 0.7)"
    : pal.ring1;
  bCtx.lineWidth = 2.5;
  bCtx.setLineDash([18, 12, 6, 12]);
  bCtx.beginPath();
  bCtx.arc(0, 0, 88, 0, Math.PI * 2);
  bCtx.stroke();

  bCtx.rotate(-animTime * (boostActiveAnim ? 2.4 : 0.7));
  bCtx.strokeStyle = boostActiveAnim ? "rgba(255, 176, 0, 0.9)" : boostDoneAnim ? "rgba(52, 211, 153, 0.65)" : pal.ring2;
  bCtx.lineWidth = 2;
  bCtx.setLineDash([24, 18]);
  bCtx.beginPath();
  bCtx.arc(0, 0, 68, 0, Math.PI * 2);
  bCtx.stroke();
  bCtx.setLineDash([]);
  bCtx.restore();

  // Floor glow
  bCtx.fillStyle = boostActiveAnim ? "rgba(56, 189, 248, 0.25)" : boostDoneAnim ? "rgba(34, 197, 94, 0.24)" : pal.floor;
  bCtx.beginPath();
  bCtx.ellipse(cx, 206, 82, 11, 0, 0, Math.PI * 2);
  bCtx.fill();

  // Clean crisp Safo sprite hovering in the warp core
  const img = boostActiveAnim || boostDoneAnim ? sprites.victory : sprites.idle;
  if (img.complete && img.naturalWidth > 0) {
    const hoverY = Math.sin(animTime * (boostActiveAnim ? 3.8 : 1.6)) * (boostActiveAnim ? 7 : 3.5);
    const sz = 186;
    bCtx.save();
    bCtx.translate(cx, cy + hoverY);
    bCtx.imageSmoothingEnabled = false;
    bCtx.drawImage(img, -sz / 2, -sz / 2, sz, sz);
    bCtx.restore();
  }
}

function drawHubSafoCanvas(now) {
  const hCanvas = document.getElementById("hubSafoCanvas");
  if (!hCanvas) return;
  const hCtx = hCanvas.getContext("2d");
  hCtx.imageSmoothingEnabled = false;

  const targetFps = settings.ultra_light ? 15 : 30;
  if (now - lastFrameTs < 1000 / targetFps) return;
  lastFrameTs = now;

  if (!isBlinking && now >= nextBlinkAt) {
    isBlinking = true;
    blinkEndAt = now + 135;
  } else if (isBlinking && now >= blinkEndAt) {
    isBlinking = false;
    nextBlinkAt = now + 2600 + Math.random() * 2200;
  }

  animTime += 0.08;
  hCtx.clearRect(0, 0, hCanvas.width, hCanvas.height);

  const pal = getThemePalette();
  const cx = 80;
  const cy = 92;

  if (settings.motion_fx && !settings.ultra_light) {
    hCtx.save();
    hCtx.translate(cx, cy);
    hCtx.rotate(animTime * 0.22);
    hCtx.strokeStyle = pal.ring1;
    hCtx.lineWidth = 1.5;
    hCtx.setLineDash([10, 8]);
    hCtx.beginPath();
    hCtx.arc(0, 0, 62, 0, Math.PI * 2);
    hCtx.stroke();
    hCtx.setLineDash([]);
    hCtx.restore();
  }

  hCtx.fillStyle = pal.floor;
  hCtx.beginPath();
  hCtx.ellipse(cx, 158, 56, 8, 0, 0, Math.PI * 2);
  hCtx.fill();

  const img = isBlinking ? sprites.idle_blink : sprites.idle;
  if (img.complete && img.naturalWidth > 0) {
    const b = Math.sin(animTime * 1.6);
    const sz = 148;
    hCtx.save();
    hCtx.translate(cx, cy + b * 2.5);
    hCtx.scale(1 + b * 0.015, 1 - b * 0.015);
    hCtx.imageSmoothingEnabled = false;
    hCtx.drawImage(img, -sz / 2, -sz / 2, sz, sz);
    hCtx.restore();
  }
}

function drawFrame(now) {
  requestAnimationFrame(drawFrame);
  if (document.hidden) return;
  if (activePage === "hub") {
    drawHubSafoCanvas(now);
    return;
  }
  if (activePage === "boost") {
    drawBoostCanvas(now);
    return;
  }
  // Pause rendering completely when not on Hub, Home, or Boost page (0% CPU!)
  if (activePage !== "home") return;

  const targetFps = settings.ultra_light ? 15 : 30;
  const interval = 1000 / targetFps;
  if (now - lastFrameTs < interval) return;
  lastFrameTs = now;

  // Natural eye-blink state machine
  if (!isBlinking && now >= nextBlinkAt) {
    isBlinking = true;
    blinkEndAt = now + 135;
  } else if (isBlinking && now >= blinkEndAt) {
    isBlinking = false;
    nextBlinkAt = now + 2600 + Math.random() * 2200;
  }

  animTime += settings.ultra_light ? 0.08 : 0.09;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const cx = 140;
  const cy = 122;
  const pal = getThemePalette();

  // Motion Graphics HUD rings behind Safo
  if (settings.motion_fx && !settings.ultra_light) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(animTime * (mascotState === "sweep" ? 0.55 : 0.18));
    ctx.strokeStyle = pal.ring1;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([12, 10]);
    ctx.beginPath();
    ctx.arc(0, 0, 86, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  // Floor platform
  ctx.fillStyle = pal.floor;
  ctx.beginPath();
  ctx.ellipse(cx, 212, 82, 11, 0, 0, Math.PI * 2);
  ctx.fill();

  // Victory sunburst
  if (mascotState === "victory" && settings.motion_fx && !settings.ultra_light) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(animTime * 0.22);
    for (let i = 0; i < 10; i++) {
      ctx.rotate((Math.PI * 2) / 10);
      ctx.fillStyle = "rgba(255, 176, 0, 0.09)";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-10, -108);
      ctx.lineTo(10, -108);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  // Select exact frame from our 12-frame pixel-art animation set!
  let img = sprites.idle;
  const frameToggle = Math.floor(animTime * 2.4) % 2 === 0;

  if (mascotState === "idle") {
    if (isBlinking) {
      img = sprites.idle_blink;
    } else if (now < talkUntil && Math.floor(now / 140) % 2 === 0) {
      img = sprites.idle_talk;
    } else {
      img = sprites.idle;
    }
  } else if (mascotState === "scan") {
    img = isBlinking ? sprites.scan_blink : frameToggle ? sprites.scan : sprites.scan_2;
  } else if (mascotState === "sweep") {
    img = isBlinking ? sprites.sweep_blink : frameToggle ? sprites.sweep : sprites.sweep_2;
  } else if (mascotState === "victory") {
    img = frameToggle ? sprites.victory : sprites.victory_2;
  }

  let offsetX = 0;
  let offsetY = Math.sin(animTime * 1.5) * 2.5;
  let rot = 0;
  let scaleX = 1;
  let scaleY = 1;

  if (mascotState === "idle") {
    const b = Math.sin(animTime * 1.5);
    scaleX = 1 + b * 0.015;
    scaleY = 1 - b * 0.015;
  } else if (mascotState === "scan") {
    offsetX = Math.sin(animTime * 1.4) * 9;
    offsetY = Math.sin(animTime * 2.8) * 2.5;
    rot = Math.sin(animTime * 1.4) * 0.03;
  } else if (mascotState === "sweep") {
    const cycle = Math.sin(animTime * 5.2);
    offsetX = cycle * 18;
    offsetY = Math.abs(cycle) * -5;
    rot = cycle * 0.075;
    scaleX = 1 + Math.abs(cycle) * 0.035;
    scaleY = 1 - Math.abs(cycle) * 0.025;
    if (Math.abs(cycle) > 0.96 && Math.random() < 0.35) {
      addShockwave(104, 198, "#ffb000", 38);
    }
  } else if (mascotState === "victory") {
    const jump = Math.abs(Math.sin(animTime * 3.8));
    offsetY = -jump * 14;
    scaleX = 1 - jump * 0.035 + (1 - jump) * 0.035;
    scaleY = 1 + jump * 0.045 - (1 - jump) * 0.035;
  }

  if (img.complete && img.naturalWidth > 0) {
    const drawSize = 196;
    ctx.save();
    ctx.translate(cx + offsetX, cy + offsetY);
    ctx.rotate(rot);
    ctx.scale(scaleX, scaleY);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
    ctx.restore();
  }

  // Living Tool Animations (Broom glow, Scanner laser cone, Sweep arc)
  drawToolAnimations(cx, cy, offsetX, offsetY);

  // Shockwaves
  for (let i = shockwaves.length - 1; i >= 0; i--) {
    const sw = shockwaves[i];
    sw.r += 3.2;
    sw.alpha -= 0.055;
    if (sw.alpha <= 0 || sw.r >= sw.maxR) {
      shockwaves.splice(i, 1);
      continue;
    }
    ctx.save();
    ctx.globalAlpha = Math.max(0, sw.alpha);
    ctx.strokeStyle = sw.color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Particles
  spawnParticles(mascotState);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.life -= p.decay;
    if (p.life <= 0) {
      particles.splice(i, 1);
      continue;
    }
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.color;
    ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
  }
  ctx.globalAlpha = 1;

  // Flying pixel junk blocks
  for (let i = junkBlocks.length - 1; i >= 0; i--) {
    const j = junkBlocks[i];
    j.x += j.vx;
    j.y += j.vy;
    j.vy += 0.1;
    j.life -= 0.04;
    if (j.life <= 0) {
      junkBlocks.splice(i, 1);
      continue;
    }
    ctx.globalAlpha = Math.max(0, j.life);
    ctx.fillStyle = "rgba(255, 85, 0, 0.9)";
    ctx.fillRect(Math.round(j.x) - 3, Math.round(j.y) - 10, 38, 13);
    ctx.fillStyle = "#fff";
    ctx.font = "bold 9px monospace";
    ctx.fillText(j.label, Math.round(j.x), Math.round(j.y));
  }
  ctx.globalAlpha = 1;

  // Storm Wind Gusts & Bare Storm-Swept Icons (NO circles!) during Scan & Sweep
  if ((mascotState === "scan" || mascotState === "sweep") && settings.motion_fx && !settings.ultra_light) {
    // Sweeping wind ribbons blowing across the stage
    ctx.save();
    for (let g = 0; g < 5; g++) {
      const gx = ((animTime * (95 + g * 24) + g * 75) % 360) - 60;
      const gy = 38 + g * 42 + Math.sin(animTime * 3 + g) * 8;
      const grad = ctx.createLinearGradient(gx, gy, gx + 75, gy - 10);
      grad.addColorStop(0, "rgba(255, 255, 255, 0)");
      grad.addColorStop(0.5, mascotState === "sweep" ? "rgba(255, 130, 0, 0.28)" : "rgba(255, 190, 40, 0.24)");
      grad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.quadraticCurveTo(gx + 36, gy - 12, gx + 75, gy - 4);
      ctx.stroke();
    }
    ctx.restore();
  }

  if ((mascotState === "scan" || mascotState === "sweep") && Math.random() < (mascotState === "sweep" ? 0.2 : 0.14)) {
    spawnFloatingScanIcon(null);
  }

  for (let i = floatingScanIcons.length - 1; i >= 0; i--) {
    const fi = floatingScanIcons[i];
    fi.wavePhase += 0.18;
    fi.x += fi.vx;
    fi.y += fi.vy + Math.sin(fi.wavePhase) * 1.4;
    fi.rot += fi.vRot;

    // Fade smoothly near edges or after passing across stage
    if (fi.x < -30 || fi.x > 310 || fi.y < -25 || fi.y > 260) {
      floatingScanIcons.splice(i, 1);
      continue;
    }

    const edgeFade = Math.min(1, Math.min(fi.x + 15, 295 - fi.x) / 35);
    const iconImg = SCAN_ICON_IMAGES[fi.key];
    if (iconImg && iconImg.complete && iconImg.naturalWidth > 0) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, edgeFade));
      ctx.translate(fi.x, fi.y);
      ctx.rotate(fi.rot);
      // Soft shadow behind bare icon (NO circle!) so it stays crisp and clear
      ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
      ctx.shadowBlur = 6;
      ctx.drawImage(iconImg, -fi.size / 2, -fi.size / 2, fi.size, fi.size);
      ctx.restore();
    }
  }
}

function replaySafoBrandLogo() {
  const wrap = document.getElementById("safoBrandLogoWrap");
  if (!wrap) return;
  const svg = wrap.querySelector("svg");
  if (!svg) return;
  const clone = svg.cloneNode(true);
  wrap.replaceChild(clone, svg);
}

document.getElementById("safoBrandFooter")?.addEventListener("click", () => {
  playTone(680, 0.05, "sine", 0.03);
  replaySafoBrandLogo();
});

// ===================== NAVIGATION (MULTI-PAGE) =====================
function switchPage(pageName) {
  if (activePage === pageName) return;
  playTone(560, 0.05, "sine", 0.03);
  activePage = pageName;

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.page === pageName);
  });
  document.querySelectorAll(".page").forEach((sec) => {
    sec.classList.toggle("active", sec.id === `page-${pageName}`);
  });

  if (pageName === "settings") {
    replaySafoBrandLogo();
  }

  // Only poll telemetry when on Boost or Hub page
  if (telemetryTimer) {
    clearInterval(telemetryTimer);
    telemetryTimer = null;
  }
  if (pageName === "boost" || pageName === "hub") {
    refreshTelemetry();
    telemetryTimer = setInterval(refreshTelemetry, settings.ultra_light ? 5500 : 3500);
  }
  if (pageName === "startup") {
    loadStartupItems();
  }
}

document.querySelectorAll(".nav-item").forEach((btn) => {
  btn.addEventListener("click", () => switchPage(btn.dataset.page));
});

document.querySelectorAll(".quick-card[data-jump]").forEach((card) => {
  card.addEventListener("click", () => switchPage(card.dataset.jump));
});

document.getElementById("hubScanBtn").addEventListener("click", () => {
  switchPage("home");
  setTimeout(runScan, 160);
});

const hubQuickBoostBtn = document.getElementById("hubQuickBoostBtn");
if (hubQuickBoostBtn) {
  hubQuickBoostBtn.addEventListener("click", () => {
    switchPage("boost");
    setTimeout(runBoost, 180);
  });
}

const hubMascotWrap = document.getElementById("hubMascotWrap");
if (hubMascotWrap) {
  hubMascotWrap.addEventListener("click", () => {
    playTone(740, 0.06, "triangle", 0.035);
    isBlinking = true;
    blinkEndAt = performance.now() + 145;
  });
}

// ===================== UI HELPERS =====================
function t(key) {
  return I18N[currentLang][key];
}

function setMascotState(state, customSpeech = null) {
  mascotState = state;
  const tagMap = {
    idle: t("state_idle"),
    scan: t("state_scan"),
    sweep: t("state_sweep"),
    victory: t("state_victory"),
  };
  document.getElementById("stateTagText").textContent = tagMap[state] || tagMap.idle;
  if (customSpeech) {
    document.getElementById("speechText").textContent = customSpeech;
    talkUntil = performance.now() + 1350;
  } else if (I18N[currentLang][`speech_${state}`]) {
    document.getElementById("speechText").textContent = I18N[currentLang][`speech_${state}`];
    talkUntil = performance.now() + 1100;
  }
}

function addLog(msg, kind = "info") {
  const box = document.getElementById("logBox");
  const line = document.createElement("div");
  line.className = `log-line ${kind}`;
  const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  line.innerHTML = `<span class="log-dot"></span><span>[${now}] ${msg}</span>`;
  box.prepend(line);
  // Keep max 60 entries in DOM for low RAM
  while (box.children.length > 60) box.removeChild(box.lastChild);
}

function setBusy(isBusy) {
  busy = isBusy;
  document.getElementById("scanBtn").disabled = isBusy;
  document.getElementById("cleanBtn").disabled = isBusy;
  document.getElementById("boostBtn").disabled = isBusy;
}

function applyTheme(themeName) {
  const valid = ["dark", "emerald", "gray", "light"].includes(themeName) ? themeName : "dark";
  settings.theme = valid;
  document.documentElement.dataset.theme = valid;

  document.querySelectorAll(".theme-opt").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.themeVal === valid);
  });

  const labelMap = {
    dark: t("theme_dark"),
    emerald: t("theme_emerald"),
    gray: t("theme_gray"),
    light: t("theme_light"),
  };
  const prefix = currentLang === "ar" ? "المظهر:" : "Theme:";
  const qEl = document.getElementById("quickThemeLabel");
  if (qEl) qEl.textContent = `${prefix} ${labelMap[valid]}`;
}

function applyLanguage() {
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[currentLang][key]) el.textContent = I18N[currentLang][key];
  });

  applyTheme(settings.theme || "dark");
  renderDeviceProfileUI();
  setMascotState(mascotState);
  renderCategories();
}

function renderCategories() {
  const list = document.getElementById("categoriesList");
  list.innerHTML = "";

  categoriesData.forEach((cat) => {
    const checked = selectedIds.has(cat.id);
    const isScanningNow = activeScanningCatId === cat.id;
    const row = document.createElement("label");
    row.className = `cat-item ${checked ? "checked" : ""} ${isScanningNow ? "scanning-now" : ""}`;
    const name = currentLang === "ar" ? cat.name_ar : cat.name_en;
    const desc = currentLang === "ar" ? cat.desc_ar : cat.desc_en;
    const sizeText = isScanningNow
      ? (currentLang === "ar" ? "جاري الفحص..." : "Scanning...")
      : cat.scanned
      ? (cat.formatted || "0 B")
      : t("unscanned");
    const filesText = isScanningNow
      ? "..."
      : cat.scanned
      ? `${(cat.files || 0).toLocaleString()} ${t("files_word")}`
      : "--";

    row.innerHTML = `
      <div class="cat-main">
        <input type="checkbox" class="cat-checkbox" data-id="${cat.id}" ${checked ? "checked" : ""} />
        <div class="cat-icon">${CATEGORY_SVGS[cat.icon] || CATEGORY_SVGS.temp}</div>
        <div class="cat-info">
          <div class="cat-name-row">
            <span class="cat-name">${name}</span>
            ${MINI_BRAND_BADGES[cat.icon] || ""}
          </div>
          <div class="cat-desc">${desc}</div>
        </div>
      </div>
      <div class="cat-meta">
        <div class="cat-size ${cat.scanned ? "" : "unscanned"}">${sizeText}</div>
        <div class="cat-files">${filesText}</div>
      </div>
    `;

    row.querySelector("input").addEventListener("change", (e) => {
      playTone(520, 0.04, "sine", 0.025);
      if (e.target.checked) selectedIds.add(cat.id);
      else selectedIds.delete(cat.id);
      row.classList.toggle("checked", e.target.checked);
      updateSelectedSummary();
    });

    list.appendChild(row);
  });

  const allSelected = categoriesData.length > 0 && selectedIds.size === categoriesData.length;
  document.getElementById("toggleAllBtn").textContent = allSelected ? t("deselect_all") : t("select_all");
  updateSelectedSummary();
}

function updateSelectedSummary() {
  const anyScanned = categoriesData.some((c) => c.scanned);
  if (!anyScanned) {
    if (!busy) document.getElementById("progressValue").textContent = "--";
    return;
  }
  let bytes = 0;
  categoriesData.forEach((c) => {
    if (selectedIds.has(c.id)) bytes += c.bytes || 0;
  });
  const mb = (bytes / (1024 * 1024)).toFixed(1);
  if (!busy) {
    document.getElementById("progressValue").textContent =
      bytes > 1024 ** 3 ? `${(bytes / 1024 ** 3).toFixed(2)} GB` : `${mb} MB`;
  }
}

// ===================== API CALLS =====================
async function loadInitialCategories() {
  try {
    const res = await fetch("/api/categories");
    const data = await res.json();
    categoriesData = data.categories || [];
    renderCategories();
  } catch (err) {
    console.error(err);
  }
}

let deviceProfile = null;

function syncSettingsControls() {
  const apEl = document.getElementById("optAutoProfile");
  if (apEl) apEl.checked = settings.auto_profile !== false;
  document.getElementById("optUltraLight").checked = !!settings.ultra_light;
  document.getElementById("optAutoScan").checked = !!settings.auto_scan;
  document.getElementById("optSoundFx").checked = !!settings.sound_fx;
  document.getElementById("optMotionFx").checked = !!settings.motion_fx;
  document.getElementById("optConfirmBin").checked = !!settings.confirm_recycle;
  const trayEl = document.getElementById("optMinToTray");
  if (trayEl) trayEl.checked = !!settings.minimize_to_tray;
  const miniCloseEl = document.getElementById("optMiniOnClose");
  if (miniCloseEl) miniCloseEl.checked = settings.mini_widget_on_close !== false;
  const ctxMenuEl = document.getElementById("optDesktopMenu");
  if (ctxMenuEl) ctxMenuEl.checked = !!settings.desktop_context_menu;
  const rgEl = document.getElementById("optRamGuard");
  if (rgEl) rgEl.checked = !!settings.auto_ram_guard;
  renderWhitelistUI();
  renderDeviceProfileUI();
}

function renderDeviceProfileUI() {
  if (!deviceProfile) return;
  const tierKey = `tier_${deviceProfile.tier || "mid"}`;
  const tierLabel = t(tierKey) || deviceProfile.tier;
  const isAuto = settings.auto_profile !== false;

  const hubSummary = document.getElementById("hubDeviceSummary");
  if (hubSummary) {
    hubSummary.textContent =
      currentLang === "ar"
        ? `جهازك: ${deviceProfile.cpu_name} • رام ${deviceProfile.ram_gb} GB • ${deviceProfile.windows}`
        : `Detected PC: ${deviceProfile.cpu_name} • ${deviceProfile.ram_gb} GB RAM • ${deviceProfile.windows}`;
  }

  const hubBadge = document.getElementById("hubProfileBadge");
  if (hubBadge) {
    hubBadge.textContent = isAuto ? `${t("profile_auto_badge")} (${tierLabel.split("•")[0].trim()})` : t("profile_manual_badge");
  }

  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setTxt("dpCpuVal", `${deviceProfile.cpu_name} (${deviceProfile.cores_logical}T)`);
  setTxt("dpRamVal", `${deviceProfile.ram_gb} GB`);
  setTxt("dpGpuVal", deviceProfile.gpu_name);
  setTxt("dpOsVal", `${deviceProfile.windows} • ${deviceProfile.screen}`);
  setTxt("dpTierBadge", tierLabel);
  setTxt(
    "dpRecommendationText",
    isAuto
      ? currentLang === "ar"
        ? `تم ضبط الإعدادات تلقائياً لمواصفات جهازك (${tierLabel})`
        : `Settings automatically tuned for your hardware (${tierLabel})`
      : currentLang === "ar"
      ? "الوضع اليدوي مفعّل — فعّل المفتاح لإعادة الضبط التلقائي حسب جهازك"
      : "Manual mode active — toggle switch ON to auto-tune for your PC"
  );
}

async function loadDeviceProfile() {
  try {
    const res = await fetch("/api/device-profile");
    const data = await res.json();
    deviceProfile = data.profile || null;
    if (data.settings) {
      settings = { ...settings, ...data.settings };
      currentLang = settings.language || "ar";
    }
    syncSettingsControls();
    applyLanguage();
  } catch (err) {
    console.error(err);
  }
}

async function loadSettings() {
  await loadDeviceProfile();
}

async function saveSettings(partial) {
  settings = { ...settings, ...partial };
  try {
    const res = await fetch("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(partial),
    });
    const updated = await res.json();
    settings = { ...settings, ...updated };
    syncSettingsControls();
  } catch (err) {
    console.error(err);
  }
}

async function refreshTelemetry() {
  try {
    const res = await fetch("/api/telemetry");
    const d = await res.json();

    const setRing = (id, pct) => {
      const el = document.getElementById(id);
      if (el) {
        const clamped = Math.max(0, Math.min(100, pct));
        el.style.strokeDashoffset = (201 * (1 - clamped / 100)).toFixed(1);
      }
    };

    document.getElementById("cpuVal").textContent = `${d.cpu_percent}%`;
    setRing("cpuRing", d.cpu_percent);
    document.getElementById("osText").textContent = d.os_name;

    document.getElementById("ramVal").textContent = `${d.ram_percent}%`;
    setRing("ramRing", d.ram_percent);
    document.getElementById("ramSub").textContent = `${d.ram_used_gb} / ${d.ram_total_gb} GB`;

    document.getElementById("diskVal").textContent = `${d.disk_percent}%`;
    setRing("diskRing", d.disk_percent);
    document.getElementById("diskSub").textContent = `${t("free_word")} ${d.disk_free_gb} GB`;

    document.getElementById("lifetimeVal").textContent = d.total_cleaned_formatted;
    document.getElementById("runsSub").textContent = `${d.clean_runs} ${t("runs_word")}`;
    document.getElementById("uptimeVal").textContent = `Uptime: ${d.uptime}`;

    const badge = document.getElementById("adminBadge");
    badge.classList.toggle("admin", d.is_admin);
    document.getElementById("adminText").textContent = d.is_admin ? t("admin_yes") : t("admin_no");

    // Update Home Hub PC Health Ring & Metrics
    const hScore = d.health_score || 90;
    const hScoreEl = document.getElementById("hubHealthScore");
    const hRingEl = document.getElementById("hubHealthRing");
    const hLabelEl = document.getElementById("hubHealthLabel");
    if (hScoreEl) hScoreEl.textContent = `${hScore}%`;
    if (hRingEl) hRingEl.style.strokeDashoffset = (251 * (1 - hScore / 100)).toFixed(1);
    if (hLabelEl) hLabelEl.textContent = hScore >= 80 ? t("health_good") : t("health_mid");
    const hr = document.getElementById("hubRamVal");
    const hd = document.getElementById("hubDiskVal");
    const hc = document.getElementById("hubCpuVal");
    if (hr) hr.textContent = `${d.ram_used_gb} / ${d.ram_total_gb} GB`;
    if (hd) hd.textContent = `${d.disk_used_gb} / ${d.disk_total_gb} GB`;
    if (hc) hc.textContent = `${d.cpu_percent}%`;
  } catch (err) {
    console.error(err);
  }
}

function renderScanHud(activeIdx, doneSet, pathLabel) {
  const hud = document.getElementById("scanHud");
  const iconsEl = document.getElementById("scanHudIcons");
  const pathEl = document.getElementById("scanHudPathText");
  hud.classList.remove("hidden");

  iconsEl.innerHTML = categoriesData
    .map((cat, idx) => {
      const cls = doneSet.has(cat.id) ? "done" : idx === activeIdx ? "scanning" : "";
      return `<div class="scan-chip ${cls}" title="${currentLang === "ar" ? cat.name_ar : cat.name_en}">${
        CATEGORY_SVGS[cat.icon] || CATEGORY_SVGS.temp
      }</div>`;
    })
    .join("");

  pathEl.textContent = pathLabel;
}

function hideScanHud() {
  document.getElementById("scanHud").classList.add("hidden");
}

function formatBytesClient(bytes) {
  if (bytes >= 1024 ** 3) return `${(bytes / 1024 ** 3).toFixed(2)} GB`;
  if (bytes >= 1024 ** 2) return `${(bytes / 1024 ** 2).toFixed(1)} MB`;
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${bytes} B`;
}

async function runScan() {
  if (busy) return;
  playTone(620, 0.09, "triangle", 0.04);
  addShockwave(140, 122, "#ffb000", 86);
  setBusy(true);
  setMascotState("scan");
  const fill = document.getElementById("progressFill");
  const label = document.getElementById("progressLabel");
  fill.style.width = "8%";
  label.textContent = t("state_scan");

  const doneSet = new Set();
  let grandBytes = 0;
  let grandFiles = 0;

  try {
    if (categoriesData.length === 0) await loadInitialCategories();

    for (let i = 0; i < categoriesData.length; i++) {
      const cat = categoriesData[i];
      activeScanningCatId = cat.id;
      spawnFloatingScanIcon(cat.icon);
      spawnFloatingScanIcon(cat.icon);
      const catName = currentLang === "ar" ? cat.name_ar : cat.name_en;
      const prefix = currentLang === "ar" ? "جاري فحص:" : "Scanning:";
      renderScanHud(i, doneSet, `${prefix} ${catName}...`);
      renderCategories();

      // Step-by-step live category scan with brief smooth visual pacing
      const [res] = await Promise.all([
        fetch("/api/scan-category", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: cat.id }),
        }),
        new Promise((r) => setTimeout(r, 340)),
      ]);

      const scannedCat = await res.json();
      categoriesData[i] = scannedCat;
      grandBytes += scannedCat.bytes || 0;
      grandFiles += scannedCat.files || 0;
      doneSet.add(cat.id);

      const sampleStr =
        scannedCat.samples && scannedCat.samples.length > 0
          ? `${catName} — ${scannedCat.samples[0]}`
          : `${catName} (${scannedCat.formatted})`;
      renderScanHud(i, doneSet, sampleStr);

      const pct = Math.round(((i + 1) / categoriesData.length) * 100);
      fill.style.width = `${pct}%`;
      document.getElementById("progressValue").textContent = formatBytesClient(grandBytes);
      playTone(540 + i * 70, 0.05, "sine", 0.025);
    }

    activeScanningCatId = null;
    renderCategories();
    setTimeout(hideScanHud, 650);

    const totalFormatted = formatBytesClient(grandBytes);
    label.textContent = currentLang === "ar" ? "اكتمل الفحص — جاهز للتنظيف" : "Scan complete — Ready to clean";
    document.getElementById("progressValue").textContent = totalFormatted;

    playTone(880, 0.1, "sine", 0.04);
    addLog(t("scan_done_log")(totalFormatted, grandFiles.toLocaleString()), "accent");
    setMascotState(
      "idle",
      currentLang === "ar"
        ? `تم العثور على ${totalFormatted} (${grandFiles.toLocaleString()} ملف مؤقت). اضغط "تنظيف الآن" لبدء الكنس.`
        : `Found ${totalFormatted} (${grandFiles.toLocaleString()} files). Click Clean Now to sweep.`
    );
  } catch (err) {
    activeScanningCatId = null;
    hideScanHud();
    addLog(`Error: ${err.message}`, "info");
    setMascotState("idle");
  } finally {
    setBusy(false);
  }
}

async function runClean() {
  if (busy) return;
  const ids = Array.from(selectedIds);
  if (ids.length === 0) {
    addLog(t("select_one_warn"), "accent");
    return;
  }

  if (settings.confirm_recycle && ids.includes("recycle_bin")) {
    if (!window.confirm(t("confirm_bin_msg"))) return;
  }

  playTone(440, 0.1, "triangle", 0.04);
  addShockwave(140, 122, "#ff5500", 90);
  setBusy(true);
  setMascotState("sweep");
  const fill = document.getElementById("progressFill");
  const label = document.getElementById("progressLabel");
  fill.style.width = "22%";
  label.textContent = t("state_sweep");

  let prog = 22;
  const timer = setInterval(() => {
    prog = Math.min(88, prog + 10);
    fill.style.width = `${prog}%`;
  }, 220);

  try {
    const [res] = await Promise.all([
      fetch("/api/clean", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ categories: ids }),
      }),
      new Promise((r) => setTimeout(r, 1600)),
    ]);

    const data = await res.json();
    clearInterval(timer);
    fill.style.width = "100%";
    label.textContent = t("state_victory");
    document.getElementById("progressValue").textContent = data.freed_formatted;

    playVictoryChime();
    addShockwave(140, 122, "#22c55e", 95);
    addLog(t("clean_done_log")(data.freed_formatted, data.deleted_files.toLocaleString()), "success");
    setMascotState(
      "victory",
      currentLang === "ar"
        ? `ممتاز! تم تنظيف ${data.freed_formatted} (${data.deleted_files.toLocaleString()} ملف) — جهازك الآن أسرع.`
        : `Done! Swept ${data.freed_formatted} (${data.deleted_files.toLocaleString()} files) — PC is cleaner.`
    );

    const scanRes = await fetch("/api/scan", { method: "POST" });
    const scanData = await scanRes.json();
    categoriesData = scanData.categories || [];
    renderCategories();

    setTimeout(() => {
      if (!busy && mascotState === "victory") setMascotState("idle");
    }, 4500);
  } catch (err) {
    clearInterval(timer);
    addLog(`Error: ${err.message}`, "info");
    setMascotState("idle");
  } finally {
    setBusy(false);
  }
}

async function runBoost() {
  if (busy) return;
  playTone(720, 0.1, "sine", 0.04);
  setBusy(true);
  boostActiveAnim = true;
  boostDoneAnim = false;
  const wrap = document.querySelector(".boost-canvas-wrap");
  if (wrap) {
    wrap.classList.remove("boosted");
    wrap.classList.add("boosting");
  }
  const badge = document.getElementById("boostStateBadge");
  if (badge) badge.textContent = "HYPER BOOSTING...";
  const banner = document.getElementById("boostResultBanner");
  banner.classList.add("hidden");

  try {
    const [res] = await Promise.all([
      fetch("/api/boost", { method: "POST" }),
      new Promise((r) => setTimeout(r, 1250)),
    ]);
    const data = await res.json();
    playVictoryChime();

    const msg = t("boost_done_log")(data.ram_freed_formatted, data.processes_optimized, data.dns_flushed);
    addLog(msg, "success");
    banner.textContent =
      currentLang === "ar"
        ? `تم التسريع: تحرير ${data.ram_freed_formatted} (${data.ram_before_percent}% ← ${data.ram_after_percent}%) + DNS.`
        : `Boosted: Freed ${data.ram_freed_formatted} (${data.ram_before_percent}% -> ${data.ram_after_percent}%) + DNS.`;
    banner.classList.remove("hidden");
    boostDoneAnim = true;
    if (wrap) {
      wrap.classList.remove("boosting");
      wrap.classList.add("boosted");
    }
    if (badge) badge.textContent = "HYPER SPEED ON";
    await refreshTelemetry();
  } catch (err) {
    addLog(`Error: ${err.message}`, "info");
    if (wrap) wrap.classList.remove("boosting");
  } finally {
    setTimeout(() => {
      boostActiveAnim = false;
    }, 800);
    setBusy(false);
  }
}

function openYoutube() {
  playTone(660, 0.07, "sine", 0.035);
  fetch("/api/open-youtube", { method: "POST" }).catch(() => {
    window.open("https://www.youtube.com/@safoai", "_blank");
  });
}

// ===================== EVENT BINDINGS =====================
document.getElementById("scanBtn").addEventListener("click", runScan);
document.getElementById("cleanBtn").addEventListener("click", runClean);
document.getElementById("boostBtn").addEventListener("click", runBoost);
document.getElementById("ytBtn").addEventListener("click", openYoutube);

document.getElementById("clearLogBtn").addEventListener("click", () => {
  document.getElementById("logBox").innerHTML = "";
  addLog(t("welcome_log"), "info");
});

document.getElementById("langToggle").addEventListener("click", () => {
  playTone(600, 0.05, "sine", 0.03);
  currentLang = currentLang === "ar" ? "en" : "ar";
  saveSettings({ language: currentLang });
  applyLanguage();
});

document.getElementById("toggleAllBtn").addEventListener("click", () => {
  playTone(540, 0.04, "sine", 0.03);
  const allSelected = categoriesData.length > 0 && selectedIds.size === categoriesData.length;
  if (allSelected) selectedIds.clear();
  else categoriesData.forEach((c) => selectedIds.add(c.id));
  renderCategories();
});

const optAutoProfileEl = document.getElementById("optAutoProfile");
if (optAutoProfileEl) {
  optAutoProfileEl.addEventListener("change", async (e) => {
    playTone(620, 0.06, "sine", 0.035);
    if (e.target.checked) {
      const res = await fetch("/api/device-profile", { method: "POST" });
      const data = await res.json();
      deviceProfile = data.profile || deviceProfile;
      settings = { ...settings, ...(data.settings || {}) };
      syncSettingsControls();
    } else {
      await saveSettings({ auto_profile: false });
    }
  });
}

document.getElementById("optUltraLight").addEventListener("change", (e) => {
  saveSettings({ ultra_light: e.target.checked });
});
document.getElementById("optAutoScan").addEventListener("change", (e) => {
  saveSettings({ auto_scan: e.target.checked });
});
document.getElementById("optSoundFx").addEventListener("change", (e) => {
  saveSettings({ sound_fx: e.target.checked });
  if (e.target.checked) playTone(680, 0.07, "sine", 0.04);
});
document.getElementById("optMotionFx").addEventListener("change", (e) => {
  saveSettings({ motion_fx: e.target.checked });
});
document.getElementById("optConfirmBin").addEventListener("change", (e) => {
  saveSettings({ confirm_recycle: e.target.checked });
});

const optMinToTrayEl = document.getElementById("optMinToTray");
if (optMinToTrayEl) {
  optMinToTrayEl.addEventListener("change", (e) => {
    saveSettings({ minimize_to_tray: e.target.checked });
  });
}

const optMiniOnCloseEl = document.getElementById("optMiniOnClose");
if (optMiniOnCloseEl) {
  optMiniOnCloseEl.addEventListener("change", (e) => {
    saveSettings({ mini_widget_on_close: e.target.checked });
  });
}

const optDesktopMenuEl = document.getElementById("optDesktopMenu");
if (optDesktopMenuEl) {
  optDesktopMenuEl.addEventListener("change", (e) => {
    playTone(620, 0.06, "sine", 0.035);
    saveSettings({ desktop_context_menu: e.target.checked });
    addLog(
      e.target.checked
        ? currentLang === "ar"
          ? "تمت إضافة اختصار التنظيف السريع في كليك يمين لسطح المكتب!"
          : "Added SafoSweep Quick Clean to Desktop right-click menu!"
        : currentLang === "ar"
        ? "تمت إزالة الاختصار من قائمة كليك يمين لسطح المكتب."
        : "Removed SafoSweep from Desktop right-click menu.",
      "accent"
    );
  });
}

const openMiniBtn = document.getElementById("openMiniBtn");
if (openMiniBtn) {
  openMiniBtn.addEventListener("click", () => {
    playTone(580, 0.05, "sine", 0.03);
    fetch("/api/mini/show", { method: "POST" });
  });
}

const optRamGuardEl = document.getElementById("optRamGuard");
if (optRamGuardEl) {
  optRamGuardEl.addEventListener("change", (e) => {
    saveSettings({ auto_ram_guard: e.target.checked });
  });
}

// ===================== WHITELIST / EXCLUSIONS =====================
function renderWhitelistUI() {
  const excApps = new Set((settings.excluded_apps || []).map((a) => a.toLowerCase()));
  document.querySelectorAll(".wl-chip").forEach((chip) => {
    const appKey = chip.dataset.app;
    const isExc = excApps.has(appKey);
    chip.classList.toggle("excluded", isExc);
  });

  const pathsBox = document.getElementById("wlPathsList");
  if (!pathsBox) return;
  const excPaths = settings.excluded_paths || [];
  pathsBox.innerHTML = "";
  excPaths.forEach((p, idx) => {
    const row = document.createElement("div");
    row.className = "wl-path-item";
    row.innerHTML = `
      <span class="wl-path-txt" title="${p}">${p}</span>
      <button class="wl-remove-btn" title="إزالة">×</button>
    `;
    row.querySelector("button").addEventListener("click", () => {
      playTone(460, 0.05, "sine", 0.03);
      const next = (settings.excluded_paths || []).filter((_, i) => i !== idx);
      saveSettings({ excluded_paths: next });
    });
    pathsBox.appendChild(row);
  });
}

document.querySelectorAll(".wl-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    playTone(560, 0.05, "sine", 0.03);
    const key = chip.dataset.app;
    const cur = new Set((settings.excluded_apps || []).map((a) => a.toLowerCase()));
    if (cur.has(key)) cur.delete(key);
    else cur.add(key);
    saveSettings({ excluded_apps: Array.from(cur) });
  });
});

const addExcludedFolderBtn = document.getElementById("addExcludedFolderBtn");
if (addExcludedFolderBtn) {
  addExcludedFolderBtn.addEventListener("click", async () => {
    playTone(600, 0.05, "sine", 0.03);
    try {
      const res = await fetch("/api/pick-folder", { method: "POST" });
      const data = await res.json();
      if (data.ok && data.path) {
        const cur = settings.excluded_paths || [];
        if (!cur.includes(data.path)) {
          saveSettings({ excluded_paths: [...cur, data.path] });
        }
      }
    } catch (err) {
      console.error(err);
    }
  });
}

document.getElementById("resetStatsBtn").addEventListener("click", async () => {
  playTone(420, 0.08, "triangle", 0.035);
  await fetch("/api/reset-stats", { method: "POST" });
  addLog(t("stats_reset_log"), "accent");
});

document.getElementById("relaunchAdminBtn").addEventListener("click", async () => {
  playTone(620, 0.08, "triangle", 0.035);
  const res = await fetch("/api/relaunch-admin", { method: "POST" });
  const data = await res.json();
  if (data.already_admin) addLog(t("already_admin_log"), "info");
});

const quitAppBtn = document.getElementById("quitAppBtn");
if (quitAppBtn) {
  quitAppBtn.addEventListener("click", () => {
    fetch("/api/quit", { method: "POST" });
  });
}

// 3-Theme Switcher (Settings Segmented Control + Quick Sidebar Cycle Button)
document.querySelectorAll(".theme-opt").forEach((btn) => {
  btn.addEventListener("click", () => {
    playTone(580, 0.05, "sine", 0.03);
    const val = btn.dataset.themeVal;
    applyTheme(val);
    saveSettings({ theme: val });
  });
});

document.getElementById("quickThemeBtn").addEventListener("click", () => {
  playTone(580, 0.05, "sine", 0.03);
  const order = ["dark", "emerald", "gray", "light"];
  const next = order[(order.indexOf(settings.theme || "dark") + 1) % order.length];
  applyTheme(next);
  saveSettings({ theme: next });
});

const STARTUP_SVGS = {
  discord: `<svg width="18" height="18" viewBox="0 0 24 24"><rect width="20" height="16" x="2" y="4" rx="5" fill="#5865F2"/><circle cx="9" cy="12" r="1.8" fill="#fff"/><circle cx="15" cy="12" r="1.8" fill="#fff"/></svg>`,
  game: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="4"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="15.5" cy="11" r="1" fill="#38BDF8"/><circle cx="17.5" cy="13" r="1" fill="#38BDF8"/></svg>`,
  spotify: `<svg width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#1DB954"/><path d="M7 10c3-1 7-.5 10 1M8 14c2.5-.6 5.5-.3 8 .8" stroke="#08080D" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg>`,
  cloud: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>`,
  browser: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF7B1A" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5" fill="#38BDF8"/></svg>`,
  gpu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22C55E" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="12" r="2.5"/><circle cx="16" cy="12" r="2.5"/></svg>`,
  audio: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A855F7" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>`,
  security: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22C55E" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>`,
  app: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 9h6v6H9z"/></svg>`,
};

const FOLDER_SVGS = {
  Downloads: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  Desktop: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
  Documents: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
  Videos: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>`,
  Pictures: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
};

const FILE_TYPE_SVGS = {
  video: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F472B6" stroke-width="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>`,
  archive: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FBBF24" stroke-width="2"><path d="M21 8v13H3V8"/><path d="M1 3h22v5H1z"/><path d="M10 12h4"/></svg>`,
  installer: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>`,
  image: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#34D399" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
  doc: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#60A5FA" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
  audio: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C084FC" stroke-width="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
  disk: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FB923C" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>`,
  file: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>`,
};

// ===================== STARTUP APPS MANAGER =====================
async function loadStartupItems() {
  const listEl = document.getElementById("startupList");
  if (!listEl) return;
  listEl.innerHTML = `<div class="empty-hint">...</div>`;
  try {
    const res = await fetch("/api/startup");
    const data = await res.json();
    const items = data.items || [];
    if (items.length === 0) {
      listEl.innerHTML = `<div class="empty-hint">${currentLang === "ar" ? "لا توجد برامج مسجلة في بدء التشغيل." : "No user startup apps found."}</div>`;
      return;
    }
    listEl.innerHTML = "";
    items.forEach((item) => {
      const row = document.createElement("div");
      row.className = "startup-row";
      const onTxt = currentLang === "ar" ? "مفعّل" : "Enabled";
      const offTxt = currentLang === "ar" ? "معطّل" : "Disabled";
      const iconTarget = item.exe_path || item.command || "";
      const fallbackSvg = STARTUP_SVGS[item.icon] || STARTUP_SVGS.app;
      row.innerHTML = `
        <div class="startup-left">
          <div class="app-badge-icon">
            ${
              iconTarget
                ? `<img src="/api/icon?path=${encodeURIComponent(iconTarget)}" class="real-win-icon" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" /><span style="display:none">${fallbackSvg}</span>`
                : fallbackSvg
            }
          </div>
          <div class="startup-info">
            <div class="startup-name">${item.name}</div>
            <div class="startup-cmd">${item.command}</div>
          </div>
        </div>
        <div class="startup-right">
          <span class="startup-state-pill ${item.enabled ? "on" : "off"}">${item.enabled ? onTxt : offTxt}</span>
          <label class="switch">
            <input type="checkbox" ${item.enabled ? "checked" : ""} />
            <span class="slider"></span>
          </label>
        </div>
      `;
      row.querySelector("input").addEventListener("change", async (e) => {
        playTone(540, 0.05, "sine", 0.03);
        const enable = e.target.checked;
        const pill = row.querySelector(".startup-state-pill");
        pill.className = `startup-state-pill ${enable ? "on" : "off"}`;
        pill.textContent = enable ? onTxt : offTxt;
        await fetch("/api/startup/toggle", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: item.name, enabled: enable }),
        });
        addLog(`${item.name}: ${enable ? "Enabled" : "Disabled"}`, "accent");
      });
      listEl.appendChild(row);
    });
  } catch (err) {
    listEl.innerHTML = `<div class="empty-hint">Error: ${err.message}</div>`;
  }
}

document.getElementById("refreshStartupBtn").addEventListener("click", () => {
  playTone(580, 0.05, "sine", 0.03);
  loadStartupItems();
});

// ===================== DISK SPACE & LARGE FILES ANALYZER =====================
let largeFilesData = [];
let selectedLargePaths = new Set();

function updateLargeFilesSelectionUI() {
  const selBtn = document.getElementById("selectAllFilesBtn");
  const delBtn = document.getElementById("deleteSelectedFilesBtn");
  const delLbl = document.getElementById("deleteSelectedLabel");

  if (largeFilesData.length === 0) {
    selBtn.classList.add("hidden");
    delBtn.classList.add("hidden");
    return;
  }

  selBtn.classList.remove("hidden");
  const allSelected = selectedLargePaths.size === largeFilesData.length;
  selBtn.textContent = allSelected ? t("deselect_all") : t("select_all");

  if (selectedLargePaths.size > 0) {
    let bytes = 0;
    largeFilesData.forEach((f) => {
      if (selectedLargePaths.has(f.path)) bytes += f.bytes || 0;
    });
    delBtn.classList.remove("hidden");
    delLbl.textContent =
      currentLang === "ar"
        ? `حذف المحدد (${formatBytesClient(bytes)})`
        : `Delete Selected (${formatBytesClient(bytes)})`;
  } else {
    delBtn.classList.add("hidden");
  }
}

function renderLargeFilesList() {
  const filesEl = document.getElementById("largeFilesList");
  if (largeFilesData.length === 0) {
    filesEl.innerHTML = `<div class="empty-hint">${currentLang === "ar" ? "لا توجد ملفات أكبر من 5 MB." : "No files larger than 5 MB found."}</div>`;
    updateLargeFilesSelectionUI();
    return;
  }

  filesEl.innerHTML = "";
  largeFilesData.forEach((file, idx) => {
    const isSel = selectedLargePaths.has(file.path);
    const row = document.createElement("div");
    row.className = `file-row space-anim ${isSel ? "selected" : ""}`;
    row.style.animationDelay = `${Math.min(idx, 12) * 40}ms`;
    const fileFallback = FILE_TYPE_SVGS[file.file_type] || FILE_TYPE_SVGS.file;
    row.innerHTML = `
      <div class="file-left">
        <input type="checkbox" class="cat-checkbox" ${isSel ? "checked" : ""} />
        <div class="file-badge-icon">
          <img src="/api/icon?path=${encodeURIComponent(file.path)}" class="real-win-icon" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" /><span style="display:none">${fileFallback}</span>
        </div>
        <div class="file-info">
          <div class="file-name">${file.name}</div>
          <div class="file-path">${file.folder} • ${file.formatted}</div>
        </div>
      </div>
      <div class="file-actions">
        <button class="btn-tiny open-loc-btn">${t("btn_open_loc")}</button>
      </div>
    `;

    row.querySelector("input").addEventListener("change", (e) => {
      playTone(520, 0.04, "sine", 0.025);
      if (e.target.checked) selectedLargePaths.add(file.path);
      else selectedLargePaths.delete(file.path);
      row.classList.toggle("selected", e.target.checked);
      updateLargeFilesSelectionUI();
    });

    row.querySelector(".open-loc-btn").addEventListener("click", () => {
      playTone(560, 0.05, "sine", 0.03);
      fetch("/api/open-location", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: file.path }),
      });
    });

    filesEl.appendChild(row);
  });

  updateLargeFilesSelectionUI();
}

async function runSpaceAnalysis() {
  const btn = document.getElementById("analyzeSpaceBtn");
  const foldersEl = document.getElementById("spaceFoldersGrid");
  const filesEl = document.getElementById("largeFilesList");
  const stageEl = document.getElementById("spaceScannerStage");
  const phaseEl = document.getElementById("spaceScanPhase");
  const subEl = document.getElementById("spaceScanSub");
  const barEl = document.getElementById("spaceScanBar");

  playTone(620, 0.08, "triangle", 0.04);
  btn.disabled = true;
  selectedLargePaths.clear();
  foldersEl.innerHTML = "";
  filesEl.innerHTML = `<div class="empty-hint">${currentLang === "ar" ? "رادار سيفو يمسح القرص الآن..." : "Safo radar is scanning your disk..."}</div>`;

  if (stageEl) {
    stageEl.classList.remove("hidden", "done");
    barEl.style.width = "16%";
  }

  const phasesAr = [
    ["جاري مسح مجلد التنزيلات والمستندات...", "تحديد المجلدات الأكثر استهلاكاً للمساحة", 32],
    ["فحص سطح المكتب والصور ومقاطع الفيديو...", "حساب أحجام الملفات وتصنيفها", 58],
    ["رصد الملفات الضخمة (+5 MB)...", "تجهيز خريطة المساحة والنتائج", 82],
  ];
  const phasesEn = [
    ["Scanning Downloads & Documents...", "Measuring top space-consuming folders", 32],
    ["Inspecting Desktop, Pictures & Videos...", "Calculating folder totals and file counts", 58],
    ["Detecting large files (+5 MB)...", "Preparing visual space breakdown", 82],
  ];
  const phases = currentLang === "ar" ? phasesAr : phasesEn;
  let stepIdx = 0;
  if (phaseEl) {
    phaseEl.textContent = phases[0][0];
    subEl.textContent = phases[0][1];
    barEl.style.width = `${phases[0][2]}%`;
  }
  const phaseTimer = setInterval(() => {
    stepIdx = (stepIdx + 1) % phases.length;
    if (phaseEl) {
      phaseEl.textContent = phases[stepIdx][0];
      subEl.textContent = phases[stepIdx][1];
      barEl.style.width = `${phases[stepIdx][2]}%`;
    }
    playTone(720 + stepIdx * 70, 0.04, "sine", 0.018);
  }, 550);

  try {
    const res = await fetch("/api/analyze-space", { method: "POST" });
    const data = await res.json();
    clearInterval(phaseTimer);

    const folders = data.folders || [];
    const totalBytes = folders.reduce((acc, f) => acc + (f.bytes || 0), 0) || 1;
    const largest = folders[0];

    if (stageEl) {
      stageEl.classList.add("done");
      barEl.style.width = "100%";
      phaseEl.textContent =
        currentLang === "ar"
          ? `اكتمل التحليل! إجمالي المجلدات الرئيسية: ${formatBytesClient(totalBytes)}`
          : `Analysis Complete! Total in main folders: ${formatBytesClient(totalBytes)}`;
      subEl.textContent =
        largest && currentLang === "ar"
          ? `أكبر مجلد: ${largest.name_ar} (${largest.formatted}) • تم رصد ${(data.large_files || []).length} ملفاً كبيراً`
          : largest
            ? `Largest: ${largest.name_en} (${largest.formatted}) • ${(data.large_files || []).length} large files found`
            : "";
    }

    foldersEl.innerHTML = folders
      .map((f, idx) => {
        const fFallback = FOLDER_SVGS[f.name_en] || FOLDER_SVGS.Documents;
        const fIcon = f.path
          ? `<img src="/api/icon?path=${encodeURIComponent(f.path)}" class="real-folder-icon" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" /><span style="display:none">${fFallback}</span>`
          : fFallback;
        const pct = Math.max(6, Math.min(100, Math.round(((f.bytes || 0) / totalBytes) * 100)));
        return `
        <div class="folder-chip card" style="animation-delay: ${idx * 75}ms">
          <div class="folder-chip-top">
            <div class="folder-icon-box">${fIcon}</div>
            <div class="folder-chip-name">${currentLang === "ar" ? f.name_ar : f.name_en}</div>
          </div>
          <div class="folder-chip-size">${f.formatted}</div>
          <div class="folder-chip-files">${f.files.toLocaleString()} ${t("files_word")}</div>
          <div class="folder-chip-bar"><div class="folder-chip-bar-fill" data-pct="${pct}"></div></div>
        </div>`;
      })
      .join("");

    requestAnimationFrame(() => {
      setTimeout(() => {
        foldersEl.querySelectorAll(".folder-chip-bar-fill").forEach((el) => {
          el.style.width = `${el.dataset.pct}%`;
        });
      }, 60);
    });

    largeFilesData = data.large_files || [];
    renderLargeFilesList();
    playVictoryChime();
  } catch (err) {
    clearInterval(phaseTimer);
    if (stageEl) stageEl.classList.add("hidden");
    filesEl.innerHTML = `<div class="empty-hint">Error: ${err.message}</div>`;
  } finally {
    btn.disabled = false;
  }
}

document.getElementById("selectAllFilesBtn").addEventListener("click", () => {
  playTone(540, 0.04, "sine", 0.03);
  if (selectedLargePaths.size === largeFilesData.length) {
    selectedLargePaths.clear();
  } else {
    largeFilesData.forEach((f) => selectedLargePaths.add(f.path));
  }
  renderLargeFilesList();
});

document.getElementById("deleteSelectedFilesBtn").addEventListener("click", async () => {
  if (selectedLargePaths.size === 0) return;
  const msg =
    currentLang === "ar"
      ? `هل تريد نقل ${selectedLargePaths.size} ملفات إلى سلة المحذوفات لتوفير المساحة؟`
      : `Move ${selectedLargePaths.size} selected file(s) to the Recycle Bin?`;
  if (!window.confirm(msg)) return;

  const delBtn = document.getElementById("deleteSelectedFilesBtn");
  delBtn.disabled = true;
  try {
    const res = await fetch("/api/delete-large-files", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paths: Array.from(selectedLargePaths) }),
    });
    const data = await res.json();
    playVictoryChime();
    addLog(
      currentLang === "ar"
        ? `تم نقل ${data.deleted_count} ملف لسلة المحذوفات وتوفير ${data.freed_formatted}.`
        : `Moved ${data.deleted_count} files to Recycle Bin, freeing ${data.freed_formatted}.`,
      "success"
    );
    await runSpaceAnalysis();
  } catch (err) {
    addLog(`Error: ${err.message}`, "info");
  } finally {
    delBtn.disabled = false;
  }
});

document.getElementById("analyzeSpaceBtn").addEventListener("click", runSpaceAnalysis);

// Check for Updates Button (Supports Online GitHub Release Check + 1-Click Download!)
let pendingUpdateUrl = null;
document.getElementById("checkUpdateBtn").addEventListener("click", async () => {
  const btn = document.getElementById("checkUpdateBtn");
  const statusEl = document.getElementById("updateStatusText");

  if (pendingUpdateUrl) {
    playTone(720, 0.08, "sine", 0.04);
    fetch("/api/open-url", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: pendingUpdateUrl }),
    });
    return;
  }

  playTone(640, 0.07, "triangle", 0.035);
  btn.disabled = true;
  statusEl.textContent = t("checking_update");

  try {
    const [res] = await Promise.all([
      fetch("/api/check-update", { method: "POST" }),
      new Promise((r) => setTimeout(r, 650)),
    ]);
    const data = await res.json();
    if (data.update_available) {
      playVictoryChime();
      pendingUpdateUrl = data.download_url;
      statusEl.textContent = t("update_found")(data.latest_version);
      btn.querySelector("span").textContent = t("btn_download_update")(data.latest_version);
      addLog(statusEl.textContent, "accent");
    } else {
      playTone(880, 0.1, "sine", 0.04);
      statusEl.textContent = t("up_to_date")(data.current_version, data.checked_at);
      addLog(statusEl.textContent, "success");
    }
  } catch (err) {
    statusEl.textContent = `Error: ${err.message}`;
  } finally {
    btn.disabled = false;
  }
});

document.getElementById("mascotStage").addEventListener("click", () => {
  if (busy) return;
  playTone(740, 0.06, "triangle", 0.035);
  addShockwave(140, 122, "#ff7b1a", 82);
  // Instant cute blink on tap!
  isBlinking = true;
  blinkEndAt = performance.now() + 140;

  const tips = I18N[currentLang].tips;
  document.getElementById("speechText").textContent = tips[tipIdx % tips.length];
  talkUntil = performance.now() + 1400;
  tipIdx++;
});

// ===================== BOOT (INSTANT CLEAN LAUNCH + AUTO HARDWARE PROFILE) =====================
(async function boot() {
  requestAnimationFrame(drawFrame);
  await loadSettings();
  await loadInitialCategories();
  addLog(t("welcome_log"), "info");

  // Refresh PC Health & Telemetry on Hub immediately
  refreshTelemetry();
  telemetryTimer = setInterval(refreshTelemetry, settings.ultra_light ? 5500 : 3500);

  if (settings.auto_scan) {
    switchPage("home");
    setTimeout(runScan, 300);
  }
})();
