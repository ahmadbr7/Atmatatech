import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sun, Moon } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/963981488708";

const content = {
  ar: {
    dir: "rtl" as const,
    lang: "ar",
    nav: { brand: "Atmata Tech", brandSub: "أتمتا تيك", cta: "تواصل معنا", langToggle: "EN" },
    hero: {
      headline1: "نحوّل عملياتك التجارية",
      headline2: "إلى منظومة آلية بالكامل",
      sub: "نبني أنظمة أتمتة أعمال متكاملة بدقة هندسية عالية. تخلص من الفوضى اليدوية وابدأ في التوسع بثقة.",
      cta: "احجز استشارة تقنية",
    },
    comparison: {
      title: "الفرق بين العمل العشوائي والمنظومة الآلية",
      before: {
        label: "قبل",
        title: "فوضى يدوية",
        items: [
          "ساعات تُهدر يومياً على إدخال البيانات ومزامنتها يدوياً بين الأنظمة.",
          "استفسارات العملاء تضيع في واتساب دون متابعة أو توثيق.",
          "أخطاء بشرية متراكمة تبطئ العمليات وتُعيق النمو.",
        ],
      },
      after: {
        label: "بعد",
        title: "أتمتة جراحية",
        items: [
          "تدفق البيانات بين الأنظمة فورياً وبدون أي تدخل بشري.",
          "بوتات ذكية تُعالج 80٪ من الاستفسارات الروتينية على الفور.",
          "تنفيذ مثالي يُحرر فريقك للتركيز على الاستراتيجية والنمو.",
        ],
      },
    },
    systems: {
      title: "أنظمتنا الأساسية",
      sub: "بنية تحتية صلبة تعتمد على أفضل التقنيات في العالم",
      items: [
        {
          num: "01", tag: "COMMUNICATION",
          title: "تكامل واتساب وإدارة علاقات العملاء",
          bullets: ["صندوق بريد موحد لكامل فريق المبيعات", "متابعة آلية وعروض مخصصة", "مزامنة CRM فورية في الوقت الحقيقي"],
        },
        {
          num: "02", tag: "INTELLIGENCE",
          title: "بوتات وعملاء الذكاء الاصطناعي",
          bullets: ["عملاء مدرّبون على بيانات شركتك تحديداً", "دعم عملاء آلي على مدار الساعة", "توجيه ذكي للاستفسارات المعقدة"],
        },
        {
          num: "03", tag: "ORCHESTRATION",
          title: "تدفقات البيانات عبر n8n",
          bullets: ["ربط أكثر من 200 منصة ونظام", "توجيه موثوق عبر Webhook و API", "منطق متسامح مع الأخطاء وبدائل تلقائية"],
        },
      ],
    },
    framework: {
      title: "كيفية العمل معنا",
      sub: "منهجية واضحة، بدون تعقيدات",
      steps: [
        { num: "01", title: "التحليل والتخطيط", desc: "ندرس عملياتك الحالية، نرصد نقاط الاختناق، ونرسم بنية تدفق البيانات المثلى." },
        { num: "02", title: "البناء والتكامل", desc: "مهندسونا يبنون خطوط الأتمتة وعملاء الذكاء الاصطناعي في بيئة مخصصة وآمنة." },
        { num: "03", title: "الإطلاق والتوسع", desc: "ننشر الأنظمة، ندرّب فريقك، ونقدم تحسيناً مستمراً لضمان التوسع السلس." },
      ],
    },
    finalCta: {
      title: "مستعد لبناء منظومتك؟",
      sub: "توقف عن إدارة الفوضى. دعنا نهندس نظاماً يُدير أعمالك بدقة جراحية.",
      cta: "احجز استشارة تقنية",
    },
    footer: `© ${new Date().getFullYear()} ATMATA TECH. جميع الحقوق محفوظة.`,
  },
  en: {
    dir: "ltr" as const,
    lang: "en",
    nav: { brand: "Atmata Tech", brandSub: "أتمتا تيك", cta: "Contact Us", langToggle: "عربي" },
    hero: {
      headline1: "We Transform Your Business Operations",
      headline2: "Into a Fully Automated System",
      sub: "We build integrated business automation systems with precision engineering. Eliminate manual chaos and start scaling with confidence.",
      cta: "Book a Technical Consultation",
    },
    comparison: {
      title: "The Difference Between Manual Chaos and Automated Systems",
      before: {
        label: "Before",
        title: "Manual Chaos",
        items: [
          "Hours wasted daily on manual data entry and platform syncing.",
          "Customer inquiries lost in WhatsApp without a unified CRM view.",
          "Human errors accumulate and slow down operations.",
        ],
      },
      after: {
        label: "After",
        title: "Surgical Automation",
        items: [
          "Data flows between systems instantly with zero manual intervention.",
          "Intelligent bots handle 80% of routine inquiries immediately.",
          "Flawless execution frees your team to focus on strategy and growth.",
        ],
      },
    },
    systems: {
      title: "Our Core Systems",
      sub: "Solid infrastructure built on the world's best technologies",
      items: [
        {
          num: "01", tag: "COMMUNICATION",
          title: "WhatsApp & CRM Integration",
          bullets: ["Unified inbox for your entire sales team", "Automated follow-ups and personalized offers", "Real-time CRM data synchronization"],
        },
        {
          num: "02", tag: "INTELLIGENCE",
          title: "AI Bots & Intelligent Agents",
          bullets: ["Agents trained specifically on your company's data", "24/7 autonomous customer support", "Smart routing for complex technical queries"],
        },
        {
          num: "03", tag: "ORCHESTRATION",
          title: "n8n Data Flow Automation",
          bullets: ["Connect 200+ distinct platforms and systems", "Reliable webhook and API routing", "Error-tolerant logic with automatic fallbacks"],
        },
      ],
    },
    framework: {
      title: "How We Work",
      sub: "A clear methodology, no complexity",
      steps: [
        { num: "01", title: "Analyze & Map", desc: "We audit your current operations, identify bottlenecks, and map the ideal data flow architecture." },
        { num: "02", title: "Build & Integrate", desc: "Our engineers build automation pipelines and AI agents in a dedicated, secure environment." },
        { num: "03", title: "Launch & Scale", desc: "We deploy systems, train your team, and provide ongoing refinement for flawless scale." },
      ],
    },
    finalCta: {
      title: "Ready to Build Your System?",
      sub: "Stop managing the chaos. Let us engineer a system that runs your business with surgical precision.",
      cta: "Book a Consultation",
    },
    footer: `© ${new Date().getFullYear()} ATMATA TECH. ALL RIGHTS RESERVED.`,
  },
};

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

const WhatsAppMockup = () => (
  <div className="w-full max-w-sm bg-card border border-border rounded-xl shadow-sm flex flex-col overflow-hidden transition-transform duration-700 ease-out group-hover:scale-[1.02]">
    <div className="h-10 border-b border-border flex items-center px-4 gap-2 bg-muted/30">
      <div className="w-2.5 h-2.5 rounded-full bg-red-400/50"></div>
      <div className="w-2.5 h-2.5 rounded-full bg-amber-400/50"></div>
      <div className="w-2.5 h-2.5 rounded-full bg-green-400/50"></div>
      <div className="mr-2 text-xs text-muted-foreground font-mono">CRM Console</div>
    </div>
    <div className="p-4 space-y-4">
      <div className="flex gap-3 items-end">
        <div className="bg-muted w-8 h-8 rounded-full shrink-0"></div>
        <div className="bg-muted/60 rounded-2xl rounded-bl-none p-3 text-sm text-muted-foreground w-[70%]">
          <div className="h-2 bg-border rounded w-full mb-2"></div>
          <div className="h-2 bg-border rounded w-2/3"></div>
        </div>
      </div>
      <div className="flex gap-3 items-end justify-end">
        <div className="bg-primary/10 border border-primary/20 rounded-2xl rounded-br-none p-3 w-[60%]">
          <div className="h-2 bg-primary/40 rounded w-full mb-2"></div>
          <div className="h-2 bg-primary/40 rounded w-1/2"></div>
        </div>
      </div>
      <div className="flex gap-3 items-end">
        <div className="bg-muted w-8 h-8 rounded-full shrink-0"></div>
        <div className="bg-muted/60 rounded-2xl rounded-bl-none p-3 w-[55%]">
          <div className="h-2 bg-border rounded w-full mb-2"></div>
          <div className="h-2 bg-border rounded w-3/4"></div>
        </div>
      </div>
      <div className="h-8 bg-muted/30 rounded-full border border-border flex items-center px-3 gap-2">
        <div className="w-3 h-3 rounded-full bg-primary/30"></div>
        <div className="h-1.5 bg-border rounded w-24"></div>
      </div>
    </div>
  </div>
);

const AIBotMockup = () => (
  <div className="w-full max-w-sm space-y-3 transition-transform duration-700 ease-out group-hover:scale-[1.02]">
    <div className="h-12 border border-border rounded-xl bg-card flex items-center px-4 justify-between shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-6 h-6 rounded-lg bg-primary/20 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
        </div>
        <div className="text-xs font-mono text-muted-foreground">AI_AGENT_01</div>
      </div>
      <div className="text-[10px] bg-green-500/10 text-green-500 border border-green-500/20 px-2 py-1 rounded-full font-mono">ACTIVE</div>
    </div>
    <div className="grid grid-cols-2 gap-3">
      <div className="h-24 border border-border rounded-xl bg-card p-4 flex flex-col justify-between shadow-sm">
        <div className="text-[10px] text-muted-foreground font-mono">Confidence</div>
        <div className="text-2xl font-mono text-foreground font-light">98.4%</div>
      </div>
      <div className="h-24 border border-border rounded-xl bg-card p-4 flex flex-col justify-between shadow-sm">
        <div className="text-[10px] text-muted-foreground font-mono">Tokens / sec</div>
        <div className="text-2xl font-mono text-foreground font-light">42.1</div>
      </div>
    </div>
    <div className="h-12 border border-border rounded-xl bg-card flex items-center px-4 gap-3 shadow-sm">
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="w-1 rounded-full bg-primary" style={{ height: `${8 + Math.sin(i * 1.2) * 6}px`, opacity: 0.4 + i * 0.12 }}></div>
        ))}
      </div>
      <div className="text-xs text-muted-foreground font-mono flex-1">Processing query...</div>
    </div>
  </div>
);

const N8nMockup = () => (
  <div className="relative w-full h-full flex items-center justify-center transition-transform duration-700 ease-out group-hover:scale-[1.02]" style={{ minHeight: 160 }}>
    <div className="absolute left-2 top-1/2 -translate-y-1/2 w-11 h-11 bg-card border border-border rounded-xl flex items-center justify-center shadow-sm z-10">
      <div className="w-4 h-4 rounded-full bg-green-500/20 border border-green-500/40"></div>
    </div>
    <div className="absolute left-[52px] top-1/2 h-px w-12 bg-border"></div>
    <div className="absolute left-[64px] top-[35%] -translate-y-1/2 w-11 h-11 bg-card border border-border rounded-xl shadow-sm z-10 flex flex-col items-center justify-center gap-1">
      <div className="w-5 h-1 bg-muted-foreground/30 rounded-full"></div>
      <div className="w-3 h-1 bg-muted-foreground/30 rounded-full"></div>
    </div>
    <div className="absolute left-[64px] top-[65%] -translate-y-1/2 w-11 h-11 bg-card border border-border rounded-xl shadow-sm z-10 flex items-center justify-center">
      <div className="w-4 h-4 bg-primary/25 rounded-lg"></div>
    </div>
    <svg className="absolute inset-0 w-full h-full text-border pointer-events-none" style={{ zIndex: 0 }}>
      <path d="M 48 80 C 56 80 56 55 64 55" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M 48 80 C 56 80 56 105 64 105" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M 120 55 L 148 55" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M 120 105 L 148 105" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
    <div className="absolute right-10 top-[35%] -translate-y-1/2 w-11 h-11 bg-primary rounded-xl shadow-md z-10 flex items-center justify-center">
      <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
    </div>
    <div className="absolute right-10 top-[65%] -translate-y-1/2 w-11 h-11 bg-card border border-border rounded-xl shadow-sm z-10 flex items-center justify-center">
      <div className="w-4 h-4 rounded-full border-2 border-muted-foreground/40 border-t-transparent animate-spin"></div>
    </div>
  </div>
);

export default function Landing() {
  const [lang, setLang] = useState<"ar" | "en">("ar");
  const [dark, setDark] = useState(true);

  const t = content[lang];

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const mockups = [<WhatsAppMockup />, <AIBotMockup />, <N8nMockup />];

  return (
    <div
      className="min-h-screen bg-background text-foreground overflow-hidden selection:bg-primary selection:text-white"
      dir={t.dir}
      lang={t.lang}
    >
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="font-sans font-bold text-lg tracking-tight">
            Atmata Tech <span className="text-primary font-normal text-sm ms-2">أتمتا تيك</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang(lang === "ar" ? "en" : "ar")}
              className="text-xs border border-border rounded-full px-3 py-1.5 text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all font-mono tracking-wider"
              data-testid="button-lang-toggle"
            >
              {t.nav.langToggle}
            </button>
            <button
              onClick={() => setDark(!dark)}
              className="w-8 h-8 flex items-center justify-center rounded-full border border-border hover:bg-muted/50 transition-all text-muted-foreground hover:text-foreground"
              data-testid="button-theme-toggle"
            >
              {dark ? <Sun size={14} /> : <Moon size={14} />}
            </button>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" data-testid="button-nav-contact">
              <Button variant="outline" className="rounded-full border-border/80 hover:bg-muted/50 hover:shadow-sm transition-all text-sm">
                {t.nav.cta}
              </Button>
            </a>
          </div>
        </div>
      </nav>

      <main className="pt-28">
        {/* 1. Hero */}
        <section className="container mx-auto px-6 py-28 md:py-40 flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="max-w-4xl"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-sans font-bold leading-[1.15] text-foreground mb-8">
              {t.hero.headline1}{" "}
              <span className="text-primary">{t.hero.headline2}</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-14 max-w-2xl mx-auto leading-relaxed">
              {t.hero.sub}
            </p>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" data-testid="button-hero-cta">
                <Button
                  size="lg"
                  className="h-14 px-10 rounded-full text-base font-medium shadow-[0_8px_30px_rgba(37,99,235,0.25)] hover:shadow-[0_12px_35px_rgba(37,99,235,0.35)] transition-all bg-primary hover:bg-primary/90 text-white"
                >
                  {t.hero.cta}
                </Button>
              </a>
            </motion.div>
          </motion.div>
        </section>

        {/* 2. Problem vs Solution */}
        <section className="container mx-auto px-6 py-24 border-t border-border/50">
          <FadeIn>
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-sans">{t.comparison.title}</h2>
            </div>
          </FadeIn>

          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-px bg-border/50 rounded-2xl overflow-hidden shadow-sm">
            <FadeIn delay={0.1} className="bg-background p-10 md:p-14 h-full flex flex-col">
              <div className="text-xs font-semibold text-muted-foreground mb-8 uppercase tracking-[0.15em]">{t.comparison.before.label}</div>
              <h3 className="text-2xl font-sans font-bold mb-6">{t.comparison.before.title}</h3>
              <ul className="space-y-5 text-muted-foreground">
                {t.comparison.before.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground mt-2 shrink-0"></span>
                    <p className="leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </FadeIn>

            <FadeIn delay={0.2} className="bg-background p-10 md:p-14 h-full flex flex-col relative overflow-hidden">
              <div className="absolute inset-0 bg-primary/[0.025] pointer-events-none"></div>
              <div className="text-xs font-semibold text-primary mb-8 uppercase tracking-[0.15em] relative z-10">{t.comparison.after.label}</div>
              <h3 className="text-2xl font-sans font-bold mb-6 relative z-10">{t.comparison.after.title}</h3>
              <ul className="space-y-5 text-foreground relative z-10">
                {t.comparison.after.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"></span>
                    <p className="leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </section>

        {/* 3. Core Systems */}
        <section className="bg-card border-y border-border/50 py-28 overflow-hidden">
          <div className="container mx-auto px-6">
            <FadeIn>
              <div className="text-center mb-24 max-w-2xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold mb-5 font-sans">{t.systems.title}</h2>
                <p className="text-muted-foreground text-lg">{t.systems.sub}</p>
              </div>
            </FadeIn>

            <div className="space-y-28">
              {t.systems.items.map((sys, i) => {
                const isEven = i % 2 === 0;
                return (
                  <div key={i} className="grid md:grid-cols-2 gap-16 items-center">
                    <FadeIn delay={0.1} className={isEven ? "order-2 md:order-1" : "order-2"}>
                      <div className="text-primary text-xs font-mono mb-4 tracking-[0.15em]">{sys.num}. {sys.tag}</div>
                      <h3 className="text-2xl md:text-3xl font-sans font-bold mb-6">{sys.title}</h3>
                      <ul className="space-y-4 text-muted-foreground">
                        {sys.bullets.map((b, j) => (
                          <li key={j} className="flex items-center gap-3">
                            <div className="w-1 h-1 bg-primary rounded-full shrink-0"></div>
                            {b}
                          </li>
                        ))}
                      </ul>
                    </FadeIn>
                    <FadeIn delay={0.2} className={isEven ? "order-1 md:order-2" : "order-1"}>
                      <div className="relative aspect-[4/3] rounded-2xl border border-border/60 bg-background shadow-lg overflow-hidden flex items-center justify-center p-8 group">
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent"></div>
                        {mockups[i]}
                      </div>
                    </FadeIn>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. The Framework */}
        <section className="container mx-auto px-6 py-28">
          <FadeIn>
            <div className="text-center mb-24 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-sans">{t.framework.title}</h2>
              <p className="text-muted-foreground">{t.framework.sub}</p>
            </div>
          </FadeIn>

          <div className="max-w-3xl mx-auto relative">
            <div className="absolute start-[23px] md:start-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-border/60"></div>

            <div className="space-y-16">
              {t.framework.steps.map((step, i) => (
                <FadeIn key={i} delay={0.1 * i} className="relative flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-16">
                  <div
                    className={`md:w-1/2 ms-16 md:ms-0 ${
                      i % 2 === 0
                        ? "md:text-end md:flex md:justify-end"
                        : "md:order-2"
                    }`}
                  >
                    <div>
                      <h4 className="text-xl font-bold font-sans mb-2">{step.title}</h4>
                      <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                  <div className="absolute start-0 md:start-1/2 md:-translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-background border border-border text-sm font-mono text-primary shadow-sm z-10">
                    {step.num}
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Final CTA */}
        <section className="py-28 mt-8 bg-foreground text-background">
          <div className="container mx-auto px-6 text-center">
            <FadeIn>
              <h2 className="text-4xl md:text-6xl font-bold font-sans mb-8">{t.finalCta.title}</h2>
              <p className="text-foreground/40 text-lg mb-14 max-w-xl mx-auto leading-relaxed">{t.finalCta.sub}</p>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} className="inline-block">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" data-testid="button-final-cta">
                  <Button
                    size="lg"
                    className="h-14 px-10 rounded-full text-base font-medium bg-background text-foreground hover:bg-background/90 shadow-[0_8px_30px_rgba(0,0,0,0.2)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.3)] transition-all"
                  >
                    {t.finalCta.cta}
                  </Button>
                </a>
              </motion.div>
            </FadeIn>
          </div>
        </section>
      </main>

      <footer className="py-7 border-t border-border/10 bg-foreground text-center">
        <div className="container mx-auto px-6 font-mono tracking-widest text-xs text-foreground/30">
          {t.footer}
        </div>
      </footer>
    </div>
  );
}
