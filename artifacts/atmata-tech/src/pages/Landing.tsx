import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sun, Moon, X, ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

/* ─── WhatsApp builder ─── */
const PHONE = "963981488708";

function buildWhatsAppUrl(answers: Record<string, string>) {
  const lines = [
    "مرحباً، أنا مهتم بخدمات Atmata Tech.",
    "",
    `- نوع النشاط: ${answers.business || "—"}`,
    `- أكبر تحدٍ الآن: ${answers.pain || "—"}`,
    `- حجم الفريق: ${answers.team || "—"}`,
    `- الهدف الرئيسي: ${answers.goal || "—"}`,
    "",
    "أرجو التواصل معي لترتيب جلسة هندسة العمليات المجانية.",
  ];
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(lines.join("\n"))}`;
}

/* ─── Survey data ─── */
const surveySteps = [
  {
    key: "business",
    question: "ما طبيعة نشاطك التجاري؟",
    questionEn: "What type of business do you run?",
    options: [
      { ar: "متجر أو تجارة إلكترونية", en: "E-commerce / Online Store" },
      { ar: "خدمات ومقاولات", en: "Services / Contracting" },
      { ar: "مطعم أو قهوة", en: "Restaurant / Café" },
      { ar: "عيادة أو رعاية صحية", en: "Clinic / Healthcare" },
      { ar: "تعليم أو تدريب", en: "Education / Training" },
      { ar: "غير ذلك", en: "Other" },
    ],
  },
  {
    key: "pain",
    question: "أكبر مشكلة تسرق وقتك وأموالك الآن؟",
    questionEn: "What's draining your time and money most right now?",
    options: [
      { ar: "الرد على رسائل الواتساب المتكررة يدوياً", en: "Manually replying to repetitive WhatsApp messages" },
      { ar: "فوضى متابعة العملاء وضياع الفرص", en: "Losing leads due to poor follow-up" },
      { ar: "نقل البيانات يدوياً بين الأنظمة والملفات", en: "Manually moving data between systems / files" },
      { ar: "أخطاء الموظفين في المهام المتكررة", en: "Employee errors in repetitive tasks" },
      { ar: "عدم وجود تقارير واضحة للأداء", en: "No clear performance reports" },
    ],
  },
  {
    key: "team",
    question: "كم عدد أفراد فريقك؟",
    questionEn: "How large is your team?",
    options: [
      { ar: "أعمل بمفردي", en: "Solo" },
      { ar: "٢–٥ أشخاص", en: "2–5 people" },
      { ar: "٦–٢٠ شخصاً", en: "6–20 people" },
      { ar: "أكثر من ٢٠ شخصاً", en: "20+ people" },
    ],
  },
  {
    key: "goal",
    question: "ماذا تريد تحقيقه خلال ٩٠ يوماً؟",
    questionEn: "What do you want to achieve in the next 90 days?",
    options: [
      { ar: "مضاعفة المبيعات بدون توظيف إضافي", en: "Double sales without hiring more staff" },
      { ar: "استعادة وقتي والخروج من الأعمال الروتينية", en: "Free my time from daily operations" },
      { ar: "تحسين تجربة عملائي وزيادة رضاهم", en: "Improve customer experience & satisfaction" },
      { ar: "تقليل الأخطاء وزيادة كفاءة الفريق", en: "Reduce errors and boost team efficiency" },
    ],
  },
];

/* ─── Content ─── */
const content = {
  ar: {
    dir: "rtl" as const,
    lang: "ar",
    langToggle: "EN",
    nav: { brand: "Atmata Tech", brandSub: "أتمتا تيك", cta: "احجز جلستك المجانية" },
    hero: {
      badge: "نظام النمو الذاتي التشغيل",
      headline1: "اترك العمل",
      headline1b: "داخل شركتك",
      headline2: "ودعها تعمل لأجلك تلقائياً",
      sub: "نصنع لك نظام نمو ذاتي التشغيل يتولى البيع، خدمة العملاء، ومتابعة العمليات على مدار الساعة — ضاعف أرباحك وحرّر وقتك دون توظيف فريق ضخم.",
      cta: "احجز جلسة هندسة عمليات مجانية",
      ctaSub: "٣٠ دقيقة كافية لترى الخريطة الكاملة لأتمتة مشروعك",
    },
    pain: {
      title: "هل تملك عملاً تجارياً.. أم أن العمل التجاري يملكك؟",
      intro: "كصاحب عمل، ينتهي يومك وأنت غارق في:",
      items: [
        { num: "01", text: "الرد على رسائل واتساب متكررة لا تنتهي" },
        { num: "02", text: "نقل بيانات يدوياً بين ملفات وأنظمة لا تتحدث مع بعضها" },
        { num: "03", text: "متابعة أخطاء الموظفين في المهام الروتينية" },
        { num: "04", text: "فرص مبيعات تضيع لأنك لم تتابع في الوقت المناسب" },
      ],
      truth: "الحقيقة المرّة:",
      truthText: "شركتك لا تتوسع لأنك أنت عنق الزجاجة. إذا توقفتَ أنت.. توقف تدفق المال.",
    },
    outcomes: {
      title: "ما الذي يتغير فعلاً في مشروعك؟",
      sub: "لا نبيع برمجيات — نبيع النتائج التي تضعها في جيبك",
      items: [
        {
          result: "ماكينة مبيعات تعمل ٢٤/٧",
          desc: "كل عميل يسأل عبر واتساب يحصل على رد فوري يقوده نحو الشراء — حتى وأنت نائم. لا يذهب لمنافسيك بعد اليوم.",
          metric: "٠ فرصة ضائعة",
        },
        {
          result: "موظف عمليات لا يخطئ ولا ينام",
          desc: "تنتقل البيانات، تُحدَّث الفواتير، وتُجدوَل المواعيد تلقائياً بدون لمسة بشرية واحدة. نسبة الخطأ ترتفع إلى صفر.",
          metric: "٠٪ أخطاء بشرية",
        },
        {
          result: "تقارير ومراقبة من شاشة واحدة",
          desc: "تتدخل يدوياً فقط حين يتطلب الأمر قرارك الاستراتيجي. أما الروتين؟ فالنظام يتولاه كاملاً.",
          metric: "١٠٠٪ تحت السيطرة",
        },
      ],
    },
    process: {
      title: "٣ خطوات تفصلك عن مشروع يعمل لأجلك",
      steps: [
        { num: "01", title: "جلسة التحليل المجانية", desc: "ندرس عملياتك الحالية ونرسم لك خريطة واضحة تُظهر أين يضيع وقتك ومالك — في ٣٠ دقيقة فقط." },
        { num: "02", title: "بناء نظام النمو الخاص بك", desc: "نصمم ونبني الأنظمة لتعمل خلف الكواليس وتغطي كل الثغرات، دون أن تضطر لفهم أي شيء تقني." },
        { num: "03", title: "التشغيل الذاتي الحقيقي", desc: "نطلق النظام ونعلمك كيف تراقب الأرباح والتقارير من شاشة واحدة. أنت تحكم، النظام ينفّذ." },
      ],
    },
    cta: {
      badge: "الأماكن محدودة هذا الأسبوع",
      title: "توقف عن إهدار ٤٠٪ من وقت فريقك في مهام يمكن للآلة فعلها في ثانية",
      sub: "احجز الآن جلسة هندسة عمليات مجانية لمدة ٣٠ دقيقة — سنخرج منها بمخطط واضح يُظهر كيف توفر آلاف الدولارات شهرياً.",
      cta: "احجز مقعدك الاستراتيجي الآن",
    },
    survey: {
      title: "قبل التواصل — ٤ أسئلة سريعة",
      sub: "حتى نعدّ لك الجلسة المناسبة تماماً لواقعك",
      next: "التالي",
      back: "رجوع",
      submit: "أرسل وافتح واتساب",
      submitSub: "ستنفتح رسالة جاهزة — اضغط إرسال فقط",
    },
  },
  en: {
    dir: "ltr" as const,
    lang: "en",
    langToggle: "عربي",
    nav: { brand: "Atmata Tech", brandSub: "أتمتا تيك", cta: "Book Your Free Session" },
    hero: {
      badge: "Self-Operating Growth System",
      headline1: "Stop Working",
      headline1b: "Inside Your Business",
      headline2: "Let It Work For You — Automatically",
      sub: "We build a self-operating growth system that handles sales, customer service, and operations 24/7 — double your revenue and reclaim your time without hiring a large team.",
      cta: "Book a Free Operations Session",
      ctaSub: "30 minutes is all it takes to map your full automation roadmap",
    },
    pain: {
      title: "Do You Own a Business... or Does the Business Own You?",
      intro: "As a business owner, your day ends buried in:",
      items: [
        { num: "01", text: "Endlessly replying to repetitive WhatsApp messages manually" },
        { num: "02", text: "Moving data by hand between files and systems that don't talk to each other" },
        { num: "03", text: "Fixing employee errors in routine, repetitive tasks" },
        { num: "04", text: "Sales opportunities slipping away because follow-up was too late" },
      ],
      truth: "The bitter truth:",
      truthText: "Your business can't scale because YOU are the bottleneck. If you stop, the money stops.",
    },
    outcomes: {
      title: "What Actually Changes in Your Business?",
      sub: "We don't sell software — we sell the results that land in your pocket",
      items: [
        {
          result: "A Sales Machine That Works 24/7",
          desc: "Every WhatsApp inquiry gets an instant reply that guides the customer toward buying — even while you sleep. No more losing leads to competitors.",
          metric: "0 leads lost",
        },
        {
          result: "An Operations Employee That Never Sleeps or Errs",
          desc: "Data moves, invoices update, and appointments schedule automatically — zero human touch. Error rate drops to zero.",
          metric: "0% human error",
        },
        {
          result: "Full Visibility From One Screen",
          desc: "You intervene manually only when a strategic decision is needed. The routine? The system handles it entirely.",
          metric: "100% in control",
        },
      ],
    },
    process: {
      title: "3 Steps Between You and a Business That Works for You",
      steps: [
        { num: "01", title: "Free Analysis Session", desc: "We study your current operations and draw a clear map showing where your time and money are leaking — in just 30 minutes." },
        { num: "02", title: "Build Your Growth System", desc: "We design and build the systems to run behind the scenes and cover every gap — no technical knowledge required from you." },
        { num: "03", title: "True Autonomous Operation", desc: "We launch the system and show you how to monitor profits and reports from one screen. You command, the system executes." },
      ],
    },
    cta: {
      badge: "Limited spots this week",
      title: "Stop Wasting 40% of Your Team's Time on Tasks a Machine Can Do in a Second",
      sub: "Book now a free 30-minute Operations Engineering Session — we'll walk out with a clear roadmap showing how to save thousands of dollars monthly.",
      cta: "Reserve Your Strategic Seat Now",
    },
    survey: {
      title: "Before We Connect — 4 Quick Questions",
      sub: "So we can tailor the session perfectly to your situation",
      next: "Next",
      back: "Back",
      submit: "Send & Open WhatsApp",
      submitSub: "A ready-to-send message will open — just hit Send",
    },
  },
};

/* ─── FadeIn helper ─── */
const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

/* ─── Survey Modal ─── */
function SurveyModal({ lang, onClose }: { lang: "ar" | "en"; onClose: () => void }) {
  const t = content[lang];
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const current = surveySteps[step];
  const isLast = step === surveySteps.length - 1;
  const isRtl = lang === "ar";

  const select = (val: string) => {
    setAnswers((prev) => ({ ...prev, [current.key]: val }));
  };

  const next = () => {
    if (isLast) {
      window.open(buildWhatsAppUrl(answers), "_blank");
      onClose();
    } else {
      setStep((s) => s + 1);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="w-full max-w-lg bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
        dir={isRtl ? "rtl" : "ltr"}
      >
        {/* Header */}
        <div className="px-6 pt-6 pb-5 border-b border-border flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold font-sans text-foreground">{t.survey.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{t.survey.sub}</p>
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors mt-0.5" data-testid="button-survey-close">
            <X size={18} />
          </button>
        </div>

        {/* Progress */}
        <div className="px-6 pt-5 pb-2">
          <div className="flex gap-1.5 mb-4">
            {surveySteps.map((_, i) => (
              <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= step ? "bg-primary" : "bg-border"}`}></div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground font-mono">{step + 1} / {surveySteps.length}</p>
        </div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isRtl ? 20 : -20 }}
            transition={{ duration: 0.25 }}
            className="px-6 pb-4"
          >
            <p className="font-semibold text-foreground mb-4 text-base leading-relaxed">
              {lang === "ar" ? current.question : current.questionEn}
            </p>
            <div className="space-y-2">
              {current.options.map((opt) => {
                const label = lang === "ar" ? opt.ar : opt.en;
                const selected = answers[current.key] === label;
                return (
                  <button
                    key={label}
                    onClick={() => select(label)}
                    className={`w-full text-start px-4 py-3 rounded-xl border text-sm transition-all duration-200 ${
                      selected
                        ? "border-primary bg-primary/10 text-foreground font-medium"
                        : "border-border hover:border-primary/50 hover:bg-muted/50 text-muted-foreground"
                    }`}
                    data-testid={`option-${current.key}-${label}`}
                  >
                    <div className="flex items-center gap-3">
                      {selected ? <CheckCircle2 size={15} className="text-primary shrink-0" /> : <div className="w-3.5 h-3.5 rounded-full border border-border shrink-0"></div>}
                      {label}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Footer */}
        <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3">
          <button
            onClick={() => setStep((s) => s - 1)}
            disabled={step === 0}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            data-testid="button-survey-back"
          >
            {isRtl ? <ArrowRight size={14} /> : <ArrowLeft size={14} />}
            {t.survey.back}
          </button>
          <button
            onClick={next}
            disabled={!answers[current.key]}
            className="flex flex-col items-center"
            data-testid="button-survey-next"
          >
            <span className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-200 ${
              answers[current.key]
                ? "bg-primary text-white shadow-[0_4px_20px_rgba(37,99,235,0.3)] hover:shadow-[0_6px_25px_rgba(37,99,235,0.4)] hover:bg-primary/90"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            }`}>
              {isLast ? t.survey.submit : t.survey.next}
              {isRtl ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
            </span>
            {isLast && answers[current.key] && (
              <span className="text-[10px] text-muted-foreground mt-1.5 font-mono">{t.survey.submitSub}</span>
            )}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Main Landing Page ─── */
export default function Landing() {
  const [lang, setLang] = useState<"ar" | "en">("ar");
  const [dark, setDark] = useState(true);
  const [showSurvey, setShowSurvey] = useState(false);

  const t = content[lang];

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const openSurvey = () => setShowSurvey(true);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-white" dir={t.dir} lang={t.lang}>

      {/* Survey Modal */}
      <AnimatePresence>
        {showSurvey && <SurveyModal lang={lang} onClose={() => setShowSurvey(false)} />}
      </AnimatePresence>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-background/85 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between gap-2">
          <div className="font-sans font-bold text-base md:text-lg tracking-tight shrink-0">
            Atmata Tech <span className="text-primary font-normal text-xs md:text-sm ms-1 hidden sm:inline">أتمتا تيك</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === "ar" ? "en" : "ar")}
              className="text-xs border border-border rounded-full px-2.5 py-1.5 text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all tracking-wider shrink-0"
              data-testid="button-lang-toggle"
            >
              {t.langToggle}
            </button>
            <button
              onClick={() => setDark(!dark)}
              className="w-8 h-8 flex items-center justify-center rounded-full border border-border hover:bg-muted/50 transition-all text-muted-foreground hover:text-foreground shrink-0"
              data-testid="button-theme-toggle"
            >
              {dark ? <Sun size={14} /> : <Moon size={14} />}
            </button>
            <Button
              onClick={openSurvey}
              size="sm"
              className="rounded-full bg-primary text-white hover:bg-primary/90 shadow-[0_4px_14px_rgba(37,99,235,0.3)] hover:shadow-[0_6px_18px_rgba(37,99,235,0.4)] transition-all text-xs md:text-sm px-3 md:px-4 shrink-0"
              data-testid="button-nav-cta"
            >
              <span className="hidden sm:inline">{t.nav.cta}</span>
              <span className="sm:hidden">{lang === "ar" ? "احجز" : "Book"}</span>
            </Button>
          </div>
        </div>
      </nav>

      <main className="pt-24">

        {/* ── 1. HERO ── */}
        <section className="container mx-auto px-6 py-28 md:py-40 flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="max-w-4xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-block border border-primary/30 bg-primary/[0.08] text-primary text-xs px-4 py-1.5 rounded-full mb-10 tracking-wide"
            >
              {t.hero.badge}
            </motion.div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-sans font-bold text-foreground mb-8" style={{ lineHeight: 1.75 }}>
              <span className="block">{t.hero.headline1}</span>
              <span className="block text-muted-foreground/60">{t.hero.headline1b}</span>
              <span className="block text-primary">{t.hero.headline2}</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              {t.hero.sub}
            </p>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
              <Button
                onClick={openSurvey}
                size="lg"
                className="h-14 px-10 rounded-full text-base font-medium shadow-[0_8px_30px_rgba(37,99,235,0.25)] hover:shadow-[0_12px_35px_rgba(37,99,235,0.35)] transition-all bg-primary hover:bg-primary/90 text-white"
                data-testid="button-hero-cta"
              >
                {t.hero.cta}
              </Button>
            </motion.div>
            <p className="text-xs text-muted-foreground mt-4 font-mono">{t.hero.ctaSub}</p>
          </motion.div>
        </section>

        {/* ── 2. PAIN SECTION ── */}
        <section className="container mx-auto px-6 py-20 border-t border-border/50">
          <FadeIn>
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 font-sans" style={{ lineHeight: 1.75 }}>{t.pain.title}</h2>
              <p className="text-muted-foreground text-lg mb-12 leading-loose">{t.pain.intro}</p>
              <div className="grid sm:grid-cols-2 gap-5 mb-14">
                {t.pain.items.map((item, i) => (
                  <FadeIn key={i} delay={0.1 * i}>
                    <div className="flex items-start gap-5 p-6 rounded-xl border border-border bg-card">
                      <span className="text-xs font-mono text-primary font-bold mt-1 shrink-0 w-6">{item.num}</span>
                      <p className="text-foreground text-sm" style={{ lineHeight: 1.8 }}>{item.text}</p>
                    </div>
                  </FadeIn>
                ))}
              </div>
              <FadeIn delay={0.4}>
                <div className="p-6 rounded-2xl border border-destructive/20 bg-destructive/5">
                  <p className="font-bold text-foreground mb-2">{t.pain.truth}</p>
                  <p className="text-muted-foreground leading-relaxed">{t.pain.truthText}</p>
                </div>
              </FadeIn>
            </div>
          </FadeIn>
        </section>

        {/* ── 3. OUTCOMES ── */}
        <section className="bg-card border-y border-border/50 py-28">
          <div className="container mx-auto px-6">
            <FadeIn>
              <div className="text-center mb-20 max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-5xl font-bold mb-5 font-sans" style={{ lineHeight: 1.75 }}>{t.outcomes.title}</h2>
                <p className="text-muted-foreground text-lg">{t.outcomes.sub}</p>
              </div>
            </FadeIn>
            <div className="grid md:grid-cols-3 gap-px bg-border/50 rounded-2xl overflow-hidden shadow-sm max-w-5xl mx-auto">
              {t.outcomes.items.map((item, i) => (
                <FadeIn key={i} delay={0.1 * i} className="bg-background p-8 md:p-10 flex flex-col h-full">
                  <div className="text-3xl font-mono font-bold text-primary mb-4">{item.metric}</div>
                  <h3 className="text-xl font-sans font-bold mb-3 text-foreground">{item.result}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm flex-1">{item.desc}</p>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── 4. PROCESS ── */}
        <section className="container mx-auto px-6 py-28">
          <FadeIn>
            <div className="text-center mb-20 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-sans" style={{ lineHeight: 1.75 }}>{t.process.title}</h2>
            </div>
          </FadeIn>
          <div className="max-w-2xl mx-auto space-y-6">
            {t.process.steps.map((step, i) => (
              <FadeIn key={i} delay={0.12 * i}>
                <div className="flex items-start gap-6 p-7 rounded-2xl border border-border bg-card hover:border-primary/30 transition-all duration-300 group">
                  <div className="shrink-0 w-12 h-12 rounded-full border border-border group-hover:border-primary/50 flex items-center justify-center text-sm font-mono text-primary transition-all">
                    {step.num}
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-2 font-sans">{step.title}</h4>
                    <p className="text-muted-foreground leading-relaxed text-sm">{step.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ── 5. FINAL CTA ── */}
        <section className="py-28 bg-primary/[0.07] border-t border-primary/15">
          <div className="container mx-auto px-6 text-center">
            <FadeIn>
              <div className="inline-block border border-primary/30 bg-primary/10 text-primary text-xs font-mono px-4 py-1.5 rounded-full mb-8 tracking-widest">
                {t.cta.badge}
              </div>
              <h2 className="text-3xl md:text-5xl font-bold font-sans text-foreground mb-6 max-w-3xl mx-auto" style={{ lineHeight: 1.75 }}>
                {t.cta.title}
              </h2>
              <p className="text-muted-foreground text-lg mb-12 max-w-xl mx-auto leading-relaxed">
                {t.cta.sub}
              </p>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} className="inline-block">
                <Button
                  onClick={openSurvey}
                  size="lg"
                  className="h-14 px-10 rounded-full text-base font-medium bg-primary text-white hover:bg-primary/90 shadow-[0_8px_30px_rgba(37,99,235,0.3)] hover:shadow-[0_12px_40px_rgba(37,99,235,0.4)] transition-all"
                  data-testid="button-final-cta"
                >
                  {t.cta.cta}
                </Button>
              </motion.div>
            </FadeIn>
          </div>
        </section>
      </main>

      <footer className="py-7 border-t border-border/50 bg-background text-center">
        <div className="container mx-auto px-6 font-mono tracking-widest text-xs text-muted-foreground/50">
          © {new Date().getFullYear()} ATMATA TECH. {lang === "ar" ? "جميع الحقوق محفوظة." : "ALL RIGHTS RESERVED."}
        </div>
      </footer>
    </div>
  );
}
