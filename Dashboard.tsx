import {
  Activity,
  ArrowUpRight,
  Bot,
  Check,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  ExternalLink,
  Hand,
  LayoutDashboard,
  Lightbulb,
  LoaderCircle,
  LockKeyhole,
  LogOut,
  Menu,
  MessageSquareText,
  RefreshCw,
  Server,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Ticket,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

type Language = "en" | "ar";
type HealthState = "loading" | "online" | "offline";
type SectionKey =
  | "overview"
  | "servers"
  | "settings"
  | "moderation"
  | "welcome"
  | "tickets"
  | "automod"
  | "protection"
  | "suggestions"
  | "assistant"
  | "logs"
  | "bot";

type NavItem = {
  slug: SectionKey;
  label: string;
  arabic: string;
  icon: LucideIcon;
};

const navItems: NavItem[] = [
  { slug: "overview", label: "Overview", arabic: "نظرة عامة", icon: LayoutDashboard },
  { slug: "servers", label: "My Servers", arabic: "خوادمي", icon: Server },
  { slug: "settings", label: "Server Settings", arabic: "إعدادات الخادم", icon: Settings2 },
  { slug: "moderation", label: "Moderation", arabic: "الإشراف", icon: ShieldCheck },
  { slug: "welcome", label: "Welcome System", arabic: "نظام الترحيب", icon: Hand },
  { slug: "tickets", label: "Tickets", arabic: "التذاكر", icon: Ticket },
  { slug: "automod", label: "Auto Moderation", arabic: "الإشراف التلقائي", icon: Bot },
  { slug: "protection", label: "Protection", arabic: "الحماية", icon: LockKeyhole },
  { slug: "suggestions", label: "Suggestions", arabic: "الاقتراحات", icon: Lightbulb },
  { slug: "assistant", label: "AI Assistant", arabic: "مساعد AI", icon: Sparkles },
  { slug: "logs", label: "Logs", arabic: "السجلات", icon: Activity },
  { slug: "bot", label: "Bot Settings", arabic: "إعدادات البوت", icon: SlidersHorizontal },
];

const copy = {
  en: {
    dashboard: "Command center",
    connected: "Core API connected",
    connecting: "Checking core API",
    offline: "Core API unavailable",
    signIn: "Login with Discord",
    language: "العربية",
    workspace: "Workspace",
    selected: "No server selected",
    preview: "Preview environment",
    awaiting: "Awaiting backend integration",
  },
  ar: {
    dashboard: "مركز القيادة",
    connected: "واجهة الـAPI متصلة",
    connecting: "جارٍ فحص الـAPI",
    offline: "واجهة الـAPI غير متاحة",
    signIn: "تسجيل الدخول عبر Discord",
    language: "English",
    workspace: "مساحة العمل",
    selected: "لم يتم اختيار خادم",
    preview: "بيئة معاينة",
    awaiting: "بانتظار تكامل الخادم الخلفي",
  },
} as const;

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="nexora-logo" aria-label="NEXORA AI SERVER">
      <span className="nexora-mark" aria-hidden="true">
        <span />
        <span />
      </span>
      {!compact && (
        <span className="nexora-wordmark">
          NEXORA <small>AI SERVER</small>
        </span>
      )}
    </div>
  );
}

function HealthBadge({ status, language }: { status: HealthState; language: Language }) {
  const labels = copy[language];
  const isOnline = status === "online";
  const isLoading = status === "loading";
  return (
    <div className={`health-badge ${isOnline ? "is-online" : isLoading ? "is-loading" : "is-offline"}`}>
      {isLoading ? <LoaderCircle className="spin" size={14} /> : isOnline ? <CircleCheck size={14} /> : <CircleAlert size={14} />}
      <span>{isOnline ? labels.connected : isLoading ? labels.connecting : labels.offline}</span>
    </div>
  );
}

function IntegrationNotice({ language, title }: { language: Language; title: string }) {
  const isArabic = language === "ar";
  return (
    <div className="integration-notice">
      <div className="notice-icon"><LockKeyhole size={18} /></div>
      <div>
        <strong>{title}</strong>
        <p>{isArabic ? "هذه الشاشة جاهزة للربط، لكن الـAPI الحالي لا يوفّر نقطة تنفيذ لهذه الوظيفة بعد. لن يتم عرض بيانات تجريبية أو الإيحاء بتغيير تم حفظه." : "This screen is ready for connection, but the current API does not expose a management endpoint for it yet. No sample data or pretend saves are shown."}</p>
      </div>
      <Button variant="outline" size="sm" onClick={() => toast(isArabic ? "تم تسجيل الحاجة إلى هذا التكامل" : "Integration need noted", { description: isArabic ? "ستبقى الشاشة في وضع آمن حتى يتوفر عقد الـAPI." : "The screen will stay in a safe state until the API contract is available." })}>
        {isArabic ? "معرفة المزيد" : "Learn more"}
        <ArrowUpRight size={14} />
      </Button>
    </div>
  );
}

function Overview({ language, health, refreshHealth }: { language: Language; health: HealthState; refreshHealth: () => void }) {
  const isArabic = language === "ar";
  const [previewToggles, setPreviewToggles] = useState({ moderation: true, antiSpam: false, logs: false });
  const toggle = (key: keyof typeof previewToggles) => {
    setPreviewToggles(prev => ({ ...prev, [key]: !prev[key] }));
    toast(isArabic ? "تم تغيير وضع المعاينة فقط" : "Preview state changed only", { description: isArabic ? "لم يتم إرسال أي تعديل إلى Discord." : "No change was sent to Discord." });
  };

  const controls = [
    { key: "moderation" as const, en: "Moderation", ar: "الإشراف", detail: isArabic ? "جاهز للربط" : "Ready to connect" },
    { key: "antiSpam" as const, en: "Anti-spam", ar: "مكافحة السبام", detail: isArabic ? "غير مُفعّل" : "Not enabled" },
    { key: "logs" as const, en: "Audit logs", ar: "سجلات التدقيق", detail: isArabic ? "غير مُفعّل" : "Not enabled" },
  ];

  return (
    <div className="dashboard-content">
      <div className="page-heading-row">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" /> {isArabic ? "حالة النظام" : "System status"}</div>
          <h1>{isArabic ? "ابدأ من الحقيقة." : "Start with the truth."}</h1>
          <p>{isArabic ? "شاهد ما هو متصل قبل أن تغيّر أي شيء في خادمك." : "See what is connected before you change anything in your server."}</p>
        </div>
        <HealthBadge status={health} language={language} />
      </div>

      <div className="dashboard-banner">
        <div className="banner-grid" />
        <div className="banner-copy">
          <span className="banner-kicker">NEXORA / {isArabic ? "مساحة العمل" : "WORKSPACE"}</span>
          <h2>{isArabic ? "لم يتم اختيار خادم بعد" : "No server selected yet"}</h2>
          <p>{isArabic ? "اربط Discord لاكتشاف الخوادم التي تملك صلاحية إدارتها. لن نخمن بياناتك." : "Connect Discord to discover servers you can manage. We will never guess your data."}</p>
          <Button className="signal-button" onClick={() => toast(isArabic ? "تسجيل دخول Discord ينتظر إعداد OAuth2" : "Discord login is awaiting OAuth2 setup", { description: isArabic ? "أضف بيانات Discord الخلفية قبل تفعيل إعادة التوجيه." : "Add the Discord backend credentials before enabling the redirect." })}>
            <MessageSquareText size={16} />
            {isArabic ? "تسجيل الدخول عبر Discord" : "Login with Discord"}
          </Button>
        </div>
        <div className="banner-status">
          <div className="status-ring"><Server size={25} /></div>
          <span>{isArabic ? "لا توجد بيانات خادم" : "No server data"}</span>
          <small>{isArabic ? "بانتظار OAuth2" : "Waiting for OAuth2"}</small>
        </div>
      </div>

      <div className="section-label-row">
        <div><span className="eyebrow-dot" /> {isArabic ? "الخدمات الأساسية" : "Core services"}</div>
        <button className="text-action" onClick={refreshHealth}><RefreshCw size={14} /> {isArabic ? "تحديث" : "Refresh"}</button>
      </div>
      <div className="service-grid">
        <div className="service-card live-card">
          <div className="service-card-top"><div className="service-symbol"><Activity size={17} /></div><span className="service-live-dot" /></div>
          <strong>Core API</strong>
          <p>{isArabic ? "نقطة الصحة الحالية" : "Existing health endpoint"}</p>
          <div className="service-value"><span className={`mini-status ${health}`} />{health === "online" ? (isArabic ? "متصل" : "Online") : health === "loading" ? (isArabic ? "جارٍ الفحص" : "Checking") : (isArabic ? "غير متصل" : "Unavailable")}</div>
        </div>
        <div className="service-card">
          <div className="service-card-top"><div className="service-symbol muted-symbol"><MessageSquareText size={17} /></div><span className="service-awaiting">●</span></div>
          <strong>Discord OAuth2</strong>
          <p>{isArabic ? "تسجيل دخول آمن" : "Secure sign-in"}</p>
          <div className="service-value muted-value">{isArabic ? "بانتظار الإعداد" : "Setup required"}</div>
        </div>
        <div className="service-card">
          <div className="service-card-top"><div className="service-symbol muted-symbol"><Server size={17} /></div><span className="service-awaiting">●</span></div>
          <strong>Bot gateway</strong>
          <p>{isArabic ? "اتصال البوت" : "Bot connection"}</p>
          <div className="service-value muted-value">{isArabic ? "لا يوجد خادم" : "No server selected"}</div>
        </div>
      </div>

      <div className="section-label-row controls-heading"><div><span className="eyebrow-dot" /> {isArabic ? "معاينة الإعدادات" : "Settings preview"}</div><span className="micro-badge">LOCAL ONLY</span></div>
      <div className="controls-card">
        <div className="controls-copy"><h3>{isArabic ? "تعرف على الإحساس قبل الربط" : "Feel the controls before connecting"}</h3><p>{isArabic ? "هذه مفاتيح واجهة محلية فقط لإظهار الحالات. الحفظ الحقيقي سيظهر بعد توصيل الـAPI." : "These are local UI controls to preview states. Real saves will appear only after the API is connected."}</p></div>
        <div className="toggle-list">
          {controls.map(control => (
            <button className="toggle-row" key={control.key} onClick={() => toggle(control.key)}>
              <span><strong>{isArabic ? control.ar : control.en}</strong><small>{control.detail}</small></span>
              <span className={`switch ${previewToggles[control.key] ? "on" : ""}`}><span /></span>
            </button>
          ))}
        </div>
      </div>

      <IntegrationNotice language={language} title={isArabic ? "إدارة الخوادم ستكون هنا" : "Server management will live here"} />
    </div>
  );
}

function EmptyServers({ language }: { language: Language }) {
  const isArabic = language === "ar";
  return (
    <div className="dashboard-content compact-content">
      <div className="page-heading-row"><div><div className="eyebrow"><span className="eyebrow-dot" /> {isArabic ? "الوجهة" : "Destination"}</div><h1>{isArabic ? "خوادمي" : "My servers"}</h1><p>{isArabic ? "الخوادم التي تملك صلاحية إدارتها ستظهر هنا بعد تسجيل الدخول." : "Servers you can manage will appear here after you sign in."}</p></div><span className="micro-badge">{isArabic ? "لا توجد بيانات" : "NO DATA"}</span></div>
      <div className="empty-state-card"><div className="empty-orbit"><Server size={34} /></div><h2>{isArabic ? "لا توجد خوادم متصلة" : "No connected servers"}</h2><p>{isArabic ? "NEXORA لا يملك وصولًا إلى حساب Discord في هذه الجلسة. سجّل الدخول بعد إعداد OAuth2 لاكتشاف خوادمك." : "NEXORA does not have access to a Discord account in this session. Sign in after OAuth2 is configured to discover your servers."}</p><Button className="signal-button" onClick={() => toast(isArabic ? "تكامل Discord غير متصل بعد" : "Discord integration is not connected yet", { description: isArabic ? "لن نعرض خوادم تجريبية." : "We will not show placeholder servers." })}><MessageSquareText size={16} />{isArabic ? "حالة التكامل" : "Integration status"}</Button></div>
    </div>
  );
}

function ConnectedSection({ language, title }: { language: Language; title: string }) {
  return <div className="dashboard-content compact-content"><div className="page-heading-row"><div><div className="eyebrow"><span className="eyebrow-dot" /> {language === "ar" ? "وحدة تحكم" : "Control module"}</div><h1>{title}</h1><p>{language === "ar" ? "واجهة جاهزة، بانتظار نقطة API موثقة." : "A ready interface, waiting for a documented API endpoint."}</p></div><span className="micro-badge">{language === "ar" ? "قريبًا" : "SOON"}</span></div><IntegrationNotice language={language} title={language === "ar" ? "هذه الوحدة غير متصلة بعد" : "This module is not connected yet"} /><div className="module-placeholder"><div className="placeholder-lines"><span /><span /><span /><span /></div><div><LockKeyhole size={19} /><strong>{language === "ar" ? "تظل البيانات خاصة وآمنة" : "Data stays private and safe"}</strong><p>{language === "ar" ? "لن يتم إنشاء إعدادات أو سجلات وهمية قبل دعمها من الخادم الخلفي." : "No fake settings or logs are created before backend support exists."}</p></div></div></div>;
}

export default function Dashboard() {
  const [location, navigate] = useLocation();
  const [language, setLanguage] = useState<Language>(() => (localStorage.getItem("nexora-language") as Language) || "en");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [health, setHealth] = useState<HealthState>("loading");
  const activeSlug = (location.split("/")[2] || "overview") as SectionKey;
  const labels = copy[language];
  const activeItem = useMemo(() => navItems.find(item => item.slug === activeSlug) || navItems[0], [activeSlug]);

  useEffect(() => {
    localStorage.setItem("nexora-language", language);
    document.documentElement.lang = language === "ar" ? "ar" : "en";
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  const refreshHealth = () => {
    setHealth("loading");
    fetch("/api/health", { credentials: "include" })
      .then(response => { if (!response.ok) throw new Error("health"); return response.json(); })
      .then(() => setHealth("online"))
      .catch(() => setHealth("offline"));
  };

  useEffect(() => { refreshHealth(); }, []);

  const goTo = (slug: SectionKey) => {
    navigate(slug === "overview" ? "/dashboard" : `/dashboard/${slug}`);
    setMobileOpen(false);
  };

  const renderSection = () => {
    if (activeSlug === "overview") return <Overview language={language} health={health} refreshHealth={refreshHealth} />;
    if (activeSlug === "servers") return <EmptyServers language={language} />;
    return <ConnectedSection language={language} title={language === "ar" ? activeItem.arabic : activeItem.label} />;
  };

  return (
    <div className="dashboard-shell" dir={language === "ar" ? "rtl" : "ltr"}>
      {mobileOpen && <button className="drawer-scrim" aria-label="Close menu" onClick={() => setMobileOpen(false)} />}
      <aside className={`dashboard-sidebar ${mobileOpen ? "drawer-open" : ""}`}>
        <div className="sidebar-top"><button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={19} /></button><Logo /></div>
        <div className="workspace-switch"><div className="workspace-icon"><Server size={17} /></div><div><span>{labels.workspace}</span><strong>{labels.selected}</strong></div><ChevronRight size={15} /></div>
        <nav className="sidebar-nav" aria-label="Dashboard navigation">
          <span className="nav-caption">{language === "ar" ? "التحكم" : "Control"}</span>
          {navItems.slice(0, 2).map(item => { const Icon = item.icon; return <button className={`nav-item ${activeSlug === item.slug ? "active" : ""}`} key={item.slug} onClick={() => goTo(item.slug)}><Icon size={17} /><span>{language === "ar" ? item.arabic : item.label}</span>{item.slug === "servers" && <span className="nav-count">0</span>}</button>; })}
          <span className="nav-caption second-caption">{language === "ar" ? "الوحدات" : "Modules"}</span>
          {navItems.slice(2).map(item => { const Icon = item.icon; return <button className={`nav-item ${activeSlug === item.slug ? "active" : ""}`} key={item.slug} onClick={() => goTo(item.slug)}><Icon size={17} /><span>{language === "ar" ? item.arabic : item.label}</span><span className="nav-lock"><LockKeyhole size={11} /></span></button>; })}
        </nav>
        <div className="sidebar-bottom"><div className="mini-profile"><div className="avatar-placeholder">?</div><div><strong>{language === "ar" ? "زائر" : "Guest"}</strong><span>{labels.preview}</span></div><button aria-label="Log out" onClick={() => toast(language === "ar" ? "لا توجد جلسة لتسجيل الخروج" : "No active session to log out")}><LogOut size={15} /></button></div><button className="sidebar-help" onClick={() => toast(language === "ar" ? "الدعم متاح بعد ربط المشروع" : "Support opens after project connection")}><ExternalLink size={14} /> {language === "ar" ? "مركز المساعدة" : "Help center"}</button></div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header"><div className="header-left"><button className="mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={20} /></button><div className="mobile-brand"><Logo compact /></div><span className="breadcrumb">NEXORA <ChevronRight size={13} /> {labels.dashboard} <ChevronRight size={13} /> <strong>{language === "ar" ? activeItem.arabic : activeItem.label}</strong></span></div><div className="header-actions"><HealthBadge status={health} language={language} /><button className="language-switch" onClick={() => setLanguage(language === "en" ? "ar" : "en")}><span className="language-globe">◎</span>{labels.language}</button><Button size="sm" className="header-login" onClick={() => toast(language === "ar" ? "تسجيل الدخول ينتظر إعداد Discord OAuth2" : "Sign-in is waiting for Discord OAuth2 setup")}><MessageSquareText size={14} />{labels.signIn}</Button></div></header>
        {renderSection()}
      </main>
    </div>
  );
}
