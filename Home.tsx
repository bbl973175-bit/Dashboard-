import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import {
  ArrowRight,
  Bot,
  Check,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  Code2,
  Globe2,
  Layers3,
  LockKeyhole,
  Menu,
  MessageSquareText,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

type Language = "en" | "ar";

const translations = {
  en: {
    nav: { product: "Product", security: "Security", faq: "FAQ", dashboard: "Open dashboard", login: "Login with Discord" },
    hero: { kicker: "AI-POWERED SERVER OPERATIONS", title: "Your Discord server.\nSmarter.", body: "NEXORA turns the busywork of server management into a calm, intelligent command center — built for communities that refuse to run on autopilot.", primary: "Add to Discord", secondary: "Open Dashboard", explore: "Explore features" },
    proof: { label: "A quieter way to run your community", one: "Observe before you automate", two: "Controls that explain themselves", three: "Security as a default" },
    features: { kicker: "THE NEXORA SYSTEM", title: "Less noise.\nMore signal.", body: "Every surface is designed to make your next action obvious — from a first welcome message to the last audit log.", cards: [{ title: "Intelligent moderation", text: "Give your team context, not just alerts. Tune the signal around the culture of your server.", tag: "01 / MODERATION" }, { title: "One calm command center", text: "Welcome flows, tickets, protection, and logs in one focused workspace.", tag: "02 / OPERATIONS" }, { title: "AI that stays honest", text: "Ask for guidance, generate setup suggestions, and always know what was actually executed.", tag: "03 / ASSISTANCE" }] },
    security: { kicker: "BUILT FOR TRUST", title: "Clarity is a\nsecurity feature.", body: "NEXORA keeps tokens and secrets on the backend, validates permissions before changes, and never pretends an action happened when the API did not confirm it.", items: ["Server-side requests", "Permission-aware controls", "Explicit integration states"] },
    faq: { kicker: "QUESTIONS, WITHOUT THE FOG", title: "Good to know.", items: [{ q: "Does NEXORA change my server automatically?", a: "Not without a connected backend confirmation. The interface is designed to show the intent, the loading state, and the confirmed result separately." }, { q: "Can I use it on mobile?", a: "Yes. The dashboard adapts into a touch-friendly navigation drawer and focused content views for Android, iPhone, tablet, and desktop." }, { q: "Is Discord OAuth2 live?", a: "The UI and secure server-side seams are prepared, but the current project still needs the Discord OAuth client credentials and bot API contract before enabling the redirect." }] },
    footer: { line: "Operate with intent.", support: "Support", terms: "Terms", discord: "Discord" },
  },
  ar: {
    nav: { product: "المنتج", security: "الأمان", faq: "الأسئلة", dashboard: "فتح لوحة التحكم", login: "تسجيل الدخول عبر Discord" },
    hero: { kicker: "إدارة خادم مدعومة بالذكاء الاصطناعي", title: "خادم Discord الخاص بك.\nأذكى.", body: "يحوّل NEXORA مهام إدارة الخادم اليومية إلى مركز قيادة هادئ وذكي — للمجتمعات التي تريد تحكمًا حقيقيًا بدل العمل التلقائي الأعمى.", primary: "إضافة إلى Discord", secondary: "فتح لوحة التحكم", explore: "استكشف المزايا" },
    proof: { label: "طريقة أهدأ لإدارة مجتمعك", one: "راقب قبل أن تؤتمت", two: "إعدادات تشرح نفسها", three: "الأمان افتراضي" },
    features: { kicker: "نظام NEXORA", title: "ضجيج أقل.\nإشارة أوضح.", body: "كل شاشة مصممة لتجعل خطوتك التالية واضحة — من أول رسالة ترحيب حتى آخر سجل تدقيق.", cards: [{ title: "إشراف ذكي", text: "امنح فريقك سياقًا لا مجرد تنبيهات. اضبط الإشارة بما يناسب ثقافة خادمك.", tag: "01 / الإشراف" }, { title: "مركز قيادة واحد", text: "الترحيب والتذاكر والحماية والسجلات في مساحة عمل مركزة.", tag: "02 / العمليات" }, { title: "ذكاء اصطناعي صادق", text: "اطلب الإرشاد واقترح الإعدادات واعرف دائمًا ما تم تنفيذه فعليًا.", tag: "03 / المساعدة" }] },
    security: { kicker: "مصمم للثقة", title: "الوضوح هو\nميزة أمان.", body: "يبقي NEXORA الرموز والأسرار في الخادم الخلفي، ويتحقق من الصلاحيات قبل التغييرات، ولا يتظاهر بنجاح أي إجراء لم يؤكده الـAPI.", items: ["طلبات من الخادم فقط", "إعدادات تراعي الصلاحيات", "حالات تكامل واضحة"] },
    faq: { kicker: "إجابات بلا ضبابية", title: "مهم أن تعرف.", items: [{ q: "هل يغيّر NEXORA خادمي تلقائيًا؟", a: "ليس دون تأكيد من الخادم الخلفي. الواجهة تفصل بين النية وحالة التحميل والنتيجة المؤكدة." }, { q: "هل يعمل على الهاتف؟", a: "نعم. تتكيف لوحة التحكم مع درج تنقل مناسب للمس ومحتوى واضح على Android وiPhone واللوحي وسطح المكتب." }, { q: "هل Discord OAuth2 متصل؟", a: "الواجهة ونقاط الخادم الآمنة جاهزة، لكن المشروع يحتاج بيانات OAuth الخاصة بـDiscord وعقد bot API قبل تفعيل إعادة التوجيه." }] },
    footer: { line: "أدر خادمك بوعي.", support: "الدعم", terms: "الشروط", discord: "Discord" },
  },
} as const;

function Logo() {
  return <div className="nexora-logo"><span className="nexora-mark" aria-hidden="true"><span /><span /></span><span className="nexora-wordmark">NEXORA <small>AI SERVER</small></span></div>;
}

function DashboardPreview({ language }: { language: Language }) {
  const isArabic = language === "ar";
  return <div className="hero-preview-shell" aria-label={isArabic ? "معاينة لوحة التحكم" : "Dashboard preview"}>
    <div className="preview-glow" />
    <div className="preview-window">
      <div className="preview-window-bar"><div className="window-dots"><span /><span /><span /></div><span className="preview-url">app.nexora.system / overview</span><span className="preview-live"><span /> LIVE PREVIEW</span></div>
      <div className="preview-window-body">
        <aside className="preview-sidebar"><div className="mini-brand"><span className="mini-glyph">N</span><span>NEXORA</span></div><div className="preview-nav active"><Layers3 size={13} /> Overview</div><div className="preview-nav"><Bot size={13} /> My servers</div><div className="preview-nav"><ShieldCheck size={13} /> Protection</div><div className="preview-nav"><Sparkles size={13} /> AI assistant</div><div className="preview-nav"><Code2 size={13} /> Logs</div><div className="preview-side-bottom"><span /> API connected</div></aside>
        <div className="preview-main"><div className="preview-heading"><div><span className="preview-kicker">NEXORA / WORKSPACE</span><h3>Start with the truth.</h3></div><span className="preview-status"><CircleCheck size={12} /> Core API</span></div><div className="preview-card-row"><div className="preview-card large"><div className="preview-card-icon cyan"><Bot size={14} /></div><span>Connected modules</span><strong>04</strong><small>Ready to configure</small></div><div className="preview-card"><div className="preview-card-icon purple"><Sparkles size={14} /></div><span>AI suggestions</span><strong>12</strong><small>Based on your server</small></div><div className="preview-card"><div className="preview-card-icon green"><ShieldCheck size={14} /></div><span>Protection</span><strong>ON</strong><small>Quietly watching</small></div></div><div className="preview-bottom-row"><div className="activity-card"><div className="activity-head"><span>Recent activity</span><small>View all <ArrowRight size={10} /></small></div><div className="activity-line"><span className="activity-icon cyan"><Zap size={10} /></span><div><strong>Anti-spam threshold updated</strong><small>Just now · by you</small></div><span className="activity-check"><Check size={11} /></span></div><div className="activity-line"><span className="activity-icon purple"><Sparkles size={10} /></span><div><strong>AI suggested a welcome flow</strong><small>4 min ago · review needed</small></div><span className="activity-check"><ChevronRight size={11} /></span></div><div className="activity-line"><span className="activity-icon green"><CircleCheck size={10} /></span><div><strong>Protection is running normally</strong><small>12 min ago · system</small></div><span className="activity-check"><Check size={11} /></span></div></div><div className="signal-card"><div className="signal-orbit"><span /><span /><span /></div><span>Server signal</span><strong>Quiet & healthy</strong><small>All systems within range</small></div></div></div>
      </div>
    </div>
  </div>;
}

function Home() {
  const [language, setLanguage] = useState<Language>(() => (localStorage.getItem("nexora-language") as Language) || "en");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [, setLocation] = useLocation();
  const t = translations[language];
  const isArabic = language === "ar";

  useEffect(() => {
    localStorage.setItem("nexora-language", language);
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
  }, [language, isArabic]);

  const switchLanguage = () => setLanguage(language === "en" ? "ar" : "en");
  const showIntegrationToast = (kind: "discord" | "login") => toast(kind === "discord" ? (isArabic ? "إضافة البوت تنتظر تكامل Discord" : "Bot install is awaiting Discord integration") : (isArabic ? "تسجيل الدخول ينتظر إعداد OAuth2" : "Login is awaiting OAuth2 setup"), { description: isArabic ? "لم يتم تنفيذ أي إجراء خارجي." : "No external action was executed." });

  return <div className="site-shell" dir={isArabic ? "rtl" : "ltr"}>
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="site-header"><Link href="/" className="brand-link"><Logo /></Link><nav className={`site-nav ${mobileMenu ? "mobile-open" : ""}`}><a href="#product" onClick={() => setMobileMenu(false)}>{t.nav.product}</a><a href="#security" onClick={() => setMobileMenu(false)}>{t.nav.security}</a><a href="#faq" onClick={() => setMobileMenu(false)}>{t.nav.faq}</a><button className="language-switch" onClick={switchLanguage}><Globe2 size={14} /> {language === "en" ? "العربية" : "English"}</button><button className="nav-login" onClick={() => showIntegrationToast("login")}>{t.nav.login}<ArrowRight size={14} /></button></nav><button className="mobile-menu" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle navigation">{mobileMenu ? <X size={22} /> : <Menu size={22} />}</button></header>

    <main>
      <section className="hero-section"><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot" /> {t.hero.kicker}</div><h1>{t.hero.title.split("\n").map((line, index) => <span key={line} className={index === 1 ? "accent-line" : ""}>{line}</span>)}</h1><p className="hero-body">{t.hero.body}</p><div className="hero-actions"><Button className="signal-button hero-primary" onClick={() => showIntegrationToast("discord")}><MessageSquareText size={17} />{t.hero.primary}<ArrowRight size={15} /></Button><button className="outline-action" onClick={() => setLocation("/dashboard")}>{t.hero.secondary}<ArrowRight size={15} /></button></div><button className="explore-action" onClick={() => document.getElementById("product")?.scrollIntoView({ behavior: "smooth" })}><span>{t.hero.explore}</span><ChevronDown size={15} /></button></div><DashboardPreview language={language} /></section>

      <section className="proof-strip"><span className="proof-label">{t.proof.label}</span><div className="proof-items"><div><span className="proof-number">01</span>{t.proof.one}</div><div><span className="proof-number">02</span>{t.proof.two}</div><div><span className="proof-number">03</span>{t.proof.three}</div></div></section>

      <section className="section-block product-section" id="product"><div className="section-intro"><div><div className="eyebrow"><span className="eyebrow-dot" /> {t.features.kicker}</div><h2>{t.features.title.split("\n").map((line, index) => <span key={line}>{line}</span>)}</h2></div><p>{t.features.body}</p></div><div className="feature-grid">{t.features.cards.map((card, index) => <article className={`feature-card feature-${index + 1}`} key={card.title}><div className="feature-top"><span>{card.tag}</span><span className="feature-arrow"><ArrowRight size={15} /></span></div><div className="feature-art"><div className="feature-art-core">{index === 0 ? <ShieldCheck size={30} /> : index === 1 ? <Layers3 size={30} /> : <Sparkles size={30} />}</div><span className="art-line line-a" /><span className="art-line line-b" /><span className="art-line line-c" /></div><h3>{card.title}</h3><p>{card.text}</p><button className="card-link" onClick={() => toast(isArabic ? "ستجد هذه الوحدة في لوحة التحكم" : "You will find this module in the dashboard")}>{isArabic ? "استكشف الوحدة" : "Explore module"}<ArrowRight size={14} /></button></article>)}</div></section>

      <section className="security-section section-block" id="security"><div className="security-art"><div className="security-grid" /><div className="security-lock"><LockKeyhole size={34} /></div><span className="security-orbit orbit-one" /><span className="security-orbit orbit-two" /><div className="security-corner corner-tl" /><div className="security-corner corner-br" /></div><div className="security-copy"><div className="eyebrow"><span className="eyebrow-dot" /> {t.security.kicker}</div><h2>{t.security.title.split("\n").map(line => <span key={line}>{line}</span>)}</h2><p>{t.security.body}</p><div className="security-list">{t.security.items.map(item => <div key={item}><CircleCheck size={17} /><span>{item}</span></div>)}</div><button className="text-action" onClick={() => toast(isArabic ? "الأمان مصمم ليكون واضحًا" : "Security is designed to stay visible")}><span>{isArabic ? "اقرأ عن فلسفة الأمان" : "Read the security philosophy"}</span><ArrowRight size={15} /></button></div></section>

      <section className="faq-section section-block" id="faq"><div className="faq-heading"><div className="eyebrow"><span className="eyebrow-dot" /> {t.faq.kicker}</div><h2>{t.faq.title}</h2><p>{isArabic ? "إذا لم تجد إجابتك، أخبرنا بما تحتاجه." : "If you do not see your answer, tell us what you need."}</p><button className="outline-action small" onClick={() => toast(isArabic ? "سيتم فتح الدعم بعد ربط المشروع" : "Support opens after project connection")}>{isArabic ? "تواصل مع الدعم" : "Contact support"}<ArrowRight size={14} /></button></div><div className="faq-list">{t.faq.items.map((item, index) => <div className={`faq-item ${openFaq === index ? "open" : ""}`} key={item.q}><button onClick={() => setOpenFaq(openFaq === index ? -1 : index)}><span>{item.q}</span>{openFaq === index ? <Minus size={17} /> : <Plus size={17} />}</button>{openFaq === index && <p>{item.a}</p>}</div>)}</div></section>
    </main>

    <footer className="site-footer"><div><Logo /><p>{t.footer.line}</p></div><div className="footer-links"><button onClick={() => showIntegrationToast("discord")}>{t.footer.discord}</button><button onClick={() => toast(isArabic ? "الدعم متاح بعد تكامل المشروع" : "Support opens after project integration")}>{t.footer.support}</button><button onClick={() => toast(isArabic ? "الشروط ستُنشر مع الإصدار العام" : "Terms will be published with the public release")}>{t.footer.terms}</button></div><div className="footer-meta"><span>© 2026 NEXORA</span><span>{isArabic ? "مصمم للمجتمعات الهادئة" : "Built for quieter communities"}</span></div></footer>
  </div>;
}

export default Home;
