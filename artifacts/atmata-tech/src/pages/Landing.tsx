import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden font-body selection:bg-primary selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="font-sans font-bold text-xl tracking-tight">Atmata Tech <span className="text-primary font-body font-normal text-sm ml-2">أتمتا تيك</span></div>
          <Button variant="outline" className="rounded-full border-border/80 hover:bg-muted/50 font-body hover:shadow-sm transition-all" data-testid="button-nav-contact">
            Contact
          </Button>
        </div>
      </nav>

      <main className="pt-32 pb-24">
        {/* 1. Hero */}
        <section className="container mx-auto px-6 py-24 md:py-40 flex flex-col items-center justify-center text-center" dir="rtl" lang="ar">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="max-w-4xl"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-sans font-extrabold leading-[1.1] text-foreground mb-8">
              نحوّل عملياتك التجارية إلى <span className="text-primary block mt-2">منظومة آلية بالكامل</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              نحن نبني أنظمة أتمتة أعمال متكاملة بدقة هندسية عالية. تخلص من الفوضى اليدوية وابدأ في التوسع بثقة.
            </p>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button size="lg" className="h-16 px-10 rounded-full text-lg font-medium shadow-[0_8px_20px_rgba(37,99,235,0.2)] hover:shadow-[0_12px_25px_rgba(37,99,235,0.3)] transition-all bg-primary hover:bg-primary/90 text-white" data-testid="button-hero-cta">
                احجز استشارة تقنية
              </Button>
            </motion.div>
          </motion.div>
        </section>

        {/* 2. Problem vs Solution */}
        <section className="container mx-auto px-6 py-32 border-t border-border/50">
          <FadeIn>
            <div className="text-center mb-24" dir="rtl" lang="ar">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-sans">الفرق بين العمل العشوائي والمنظومة الآلية</h2>
            </div>
          </FadeIn>
          
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-px bg-border/50 rounded-2xl overflow-hidden shadow-sm">
            <FadeIn delay={0.1} className="bg-background p-10 md:p-16 h-full flex flex-col justify-center">
              <div className="text-sm font-semibold text-muted-foreground mb-8 uppercase tracking-widest">Before</div>
              <h3 className="text-2xl font-sans font-bold mb-6">Manual Chaos</h3>
              <ul className="space-y-6 text-muted-foreground font-body">
                <li className="flex items-start gap-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground mt-2 shrink-0"></span>
                  <p>Endless hours wasted on repetitive data entry and syncing across platforms.</p>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground mt-2 shrink-0"></span>
                  <p>Customer inquiries lost in WhatsApp without a unified CRM view.</p>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground mt-2 shrink-0"></span>
                  <p>Human errors compounding and slowing down operations.</p>
                </li>
              </ul>
            </FadeIn>
            
            <FadeIn delay={0.2} className="bg-background p-10 md:p-16 h-full flex flex-col justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-primary/[0.02] pointer-events-none"></div>
              <div className="text-sm font-semibold text-primary mb-8 uppercase tracking-widest relative z-10">After</div>
              <h3 className="text-2xl font-sans font-bold mb-6 relative z-10">Surgical Automation</h3>
              <ul className="space-y-6 text-foreground font-body relative z-10">
                <li className="flex items-start gap-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"></span>
                  <p>Data flows seamlessly between systems in real-time, zero intervention.</p>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"></span>
                  <p>Intelligent bots handle 80% of routine inquiries instantly.</p>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"></span>
                  <p>Flawless execution, allowing your team to focus on strategy and growth.</p>
                </li>
              </ul>
            </FadeIn>
          </div>
        </section>

        {/* 3. Core Systems */}
        <section className="bg-card border-y border-border/50 py-32 overflow-hidden">
          <div className="container mx-auto px-6">
            <FadeIn>
              <div className="text-center mb-24 max-w-2xl mx-auto" dir="rtl" lang="ar">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 font-sans">أنظمتنا الأساسية</h2>
                <p className="text-muted-foreground text-lg">بنية تحتية صلبة تعتمد على أفضل التقنيات في العالم</p>
              </div>
            </FadeIn>

            <div className="space-y-32">
              {/* System 1: WhatsApp */}
              <div className="grid md:grid-cols-2 gap-16 items-center">
                <FadeIn delay={0.1} className="order-2 md:order-1">
                  <div className="text-primary text-sm font-mono mb-4 tracking-wider">01. COMMUNICATION</div>
                  <h3 className="text-3xl font-sans font-bold mb-6">WhatsApp & CRM Integration</h3>
                  <ul className="space-y-4 text-muted-foreground mb-8 font-body">
                    <li className="flex items-center gap-3"><div className="w-1 h-1 bg-primary rounded-full"></div> Unified inbox for your entire team</li>
                    <li className="flex items-center gap-3"><div className="w-1 h-1 bg-primary rounded-full"></div> Automated follow-ups and abandoned cart recovery</li>
                    <li className="flex items-center gap-3"><div className="w-1 h-1 bg-primary rounded-full"></div> CRM data synchronization in real-time</li>
                  </ul>
                </FadeIn>
                <FadeIn delay={0.2} className="order-1 md:order-2">
                  <div className="relative aspect-[4/3] rounded-xl border border-border/50 bg-background shadow-lg overflow-hidden flex items-center justify-center p-8 group">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent opacity-50"></div>
                    <div className="w-full max-w-sm bg-card border border-border rounded-lg shadow-sm flex flex-col overflow-hidden transition-transform duration-700 ease-out group-hover:scale-[1.02]">
                      <div className="h-10 border-b border-border flex items-center px-4 gap-2 bg-muted/30">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400/50"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-400/50"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-green-400/50"></div>
                      </div>
                      <div className="p-4 space-y-4">
                        <div className="flex gap-3 items-end">
                          <div className="bg-muted w-8 h-8 rounded-full shrink-0"></div>
                          <div className="bg-muted/50 rounded-2xl rounded-bl-none p-3 text-sm text-muted-foreground w-[70%]">
                            <div className="h-2 bg-border rounded w-full mb-2"></div>
                            <div className="h-2 bg-border rounded w-2/3"></div>
                          </div>
                        </div>
                        <div className="flex gap-3 items-end justify-end">
                          <div className="bg-primary/10 border border-primary/20 rounded-2xl rounded-br-none p-3 text-sm w-[60%]">
                            <div className="h-2 bg-primary/40 rounded w-full mb-2"></div>
                            <div className="h-2 bg-primary/40 rounded w-1/2"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              </div>

              {/* System 2: AI Bots */}
              <div className="grid md:grid-cols-2 gap-16 items-center">
                <FadeIn delay={0.1}>
                  <div className="relative aspect-[4/3] rounded-xl border border-border/50 bg-background shadow-lg overflow-hidden flex items-center justify-center p-8 group">
                     <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent opacity-50"></div>
                     <div className="w-full max-w-sm space-y-3 transition-transform duration-700 ease-out group-hover:scale-[1.02]">
                        <div className="h-12 border border-border rounded-lg bg-card flex items-center px-4 justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-6 h-6 rounded bg-primary/20 flex items-center justify-center">
                              <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                            </div>
                            <div className="text-xs font-mono text-muted-foreground">AI_AGENT_01</div>
                          </div>
                          <div className="text-[10px] bg-green-500/10 text-green-600 px-2 py-1 rounded">ACTIVE</div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="h-24 border border-border rounded-lg bg-card p-4 flex flex-col justify-between">
                             <div className="text-[10px] text-muted-foreground">Confidence</div>
                             <div className="text-xl font-mono text-foreground">98.4%</div>
                          </div>
                          <div className="h-24 border border-border rounded-lg bg-card p-4 flex flex-col justify-between">
                             <div className="text-[10px] text-muted-foreground">Tokens / sec</div>
                             <div className="text-xl font-mono text-foreground">42.1</div>
                          </div>
                        </div>
                     </div>
                  </div>
                </FadeIn>
                <FadeIn delay={0.2}>
                  <div className="text-primary text-sm font-mono mb-4 tracking-wider">02. INTELLIGENCE</div>
                  <h3 className="text-3xl font-sans font-bold mb-6">AI Bots & Agents</h3>
                  <ul className="space-y-4 text-muted-foreground mb-8 font-body">
                    <li className="flex items-center gap-3"><div className="w-1 h-1 bg-primary rounded-full"></div> Context-aware agents trained on your data</li>
                    <li className="flex items-center gap-3"><div className="w-1 h-1 bg-primary rounded-full"></div> 24/7 autonomous customer support</li>
                    <li className="flex items-center gap-3"><div className="w-1 h-1 bg-primary rounded-full"></div> Smart routing for complex technical queries</li>
                  </ul>
                </FadeIn>
              </div>

              {/* System 3: n8n */}
              <div className="grid md:grid-cols-2 gap-16 items-center">
                <FadeIn delay={0.1} className="order-2 md:order-1">
                  <div className="text-primary text-sm font-mono mb-4 tracking-wider">03. ORCHESTRATION</div>
                  <h3 className="text-3xl font-sans font-bold mb-6">n8n Data Flows</h3>
                  <ul className="space-y-4 text-muted-foreground mb-8 font-body">
                    <li className="flex items-center gap-3"><div className="w-1 h-1 bg-primary rounded-full"></div> Connect over 200+ distinct platforms</li>
                    <li className="flex items-center gap-3"><div className="w-1 h-1 bg-primary rounded-full"></div> Highly reliable webhook and API routing</li>
                    <li className="flex items-center gap-3"><div className="w-1 h-1 bg-primary rounded-full"></div> Error-tolerant logic with automatic fallbacks</li>
                  </ul>
                </FadeIn>
                <FadeIn delay={0.2} className="order-1 md:order-2">
                  <div className="relative aspect-[4/3] rounded-xl border border-border/50 bg-background shadow-lg overflow-hidden flex items-center justify-center p-8 group">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent opacity-50"></div>
                    <div className="relative w-full h-full flex items-center justify-center transition-transform duration-700 ease-out group-hover:scale-[1.02]">
                      {/* Fake n8n flow */}
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-card border border-border rounded-lg flex items-center justify-center shadow-sm z-10">
                        <div className="w-4 h-4 rounded-full bg-green-500/20 border border-green-500/50"></div>
                      </div>
                      <div className="absolute left-16 top-1/2 h-px w-16 bg-border"></div>
                      
                      <div className="absolute left-32 top-1/3 -translate-y-1/2 w-12 h-12 bg-card border border-border rounded-lg shadow-sm z-10 flex flex-col items-center justify-center gap-1">
                        <div className="w-6 h-1 bg-muted rounded-full"></div>
                        <div className="w-4 h-1 bg-muted rounded-full"></div>
                      </div>
                      
                      <div className="absolute left-32 top-2/3 -translate-y-1/2 w-12 h-12 bg-card border border-border rounded-lg shadow-sm z-10 flex flex-col items-center justify-center gap-1">
                        <div className="w-4 h-4 bg-primary/20 rounded"></div>
                      </div>

                      <svg className="absolute left-16 top-0 w-full h-full text-border pointer-events-none" style={{zIndex: 0}}>
                        <path d="M 0 150 C 40 150, 40 100, 64 100" fill="none" stroke="currentColor" strokeWidth="1" />
                        <path d="M 0 150 C 40 150, 40 200, 64 200" fill="none" stroke="currentColor" strokeWidth="1" />
                        <path d="M 112 100 L 160 100" fill="none" stroke="currentColor" strokeWidth="1" />
                        <path d="M 112 200 L 160 200" fill="none" stroke="currentColor" strokeWidth="1" />
                      </svg>
                      
                      <div className="absolute right-8 top-1/3 -translate-y-1/2 w-12 h-12 bg-primary text-primary-foreground rounded-lg shadow-md z-10 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
                      </div>
                      <div className="absolute right-8 top-2/3 -translate-y-1/2 w-12 h-12 bg-card border border-border rounded-lg shadow-sm z-10 flex items-center justify-center">
                        <div className="w-4 h-4 rounded-full border-2 border-muted-foreground border-t-transparent animate-spin"></div>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* 4. The Framework */}
        <section className="container mx-auto px-6 py-32">
          <FadeIn>
            <div className="text-center mb-24 max-w-2xl mx-auto" dir="rtl" lang="ar">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-sans">كيفية العمل</h2>
              <p className="text-muted-foreground">منهجية واضحة، بدون تعقيدات</p>
            </div>
          </FadeIn>

          <div className="max-w-4xl mx-auto relative">
            <div className="absolute left-[23px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-border/60"></div>
            
            <div className="space-y-16">
              {[
                {
                  num: "01",
                  title: "Analyze & Map",
                  desc: "We audit your current operations, identify bottlenecks, and map the ideal data flow architecture.",
                },
                {
                  num: "02",
                  title: "Build & Integrate",
                  desc: "Our engineers construct the automation pipelines, AI agents, and integrations in an isolated staging environment.",
                },
                {
                  num: "03",
                  title: "Launch & Scale",
                  desc: "We deploy the systems, train your team, and provide ongoing refinement to ensure flawless scale.",
                }
              ].map((step, i) => (
                <FadeIn key={i} delay={0.1 * i} className="relative flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-16">
                  <div className={`md:w-1/2 flex ${i % 2 === 0 ? 'md:justify-end text-left md:text-right' : 'md:justify-start md:order-2 text-left'} ml-16 md:ml-0`}>
                    <div>
                      <h4 className="text-xl font-bold font-sans mb-2">{step.title}</h4>
                      <p className="text-muted-foreground font-body">{step.desc}</p>
                    </div>
                  </div>
                  <div className="absolute left-0 md:left-1/2 -translate-x-0 md:-translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-background border border-border text-sm font-mono text-primary shadow-sm z-10 md:order-1">
                    {step.num}
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Final CTA */}
        <section className="bg-foreground text-background py-32 mt-16">
          <div className="container mx-auto px-6 text-center">
            <FadeIn>
              <h2 className="text-4xl md:text-6xl font-bold font-sans mb-8" dir="rtl" lang="ar">
                مستعد لبناء منظومتك؟
              </h2>
              <p className="text-muted text-lg mb-12 max-w-xl mx-auto font-body">
                Stop managing the chaos. Let us engineer a system that runs your business with surgical precision.
              </p>
              <Button size="lg" className="h-16 px-10 rounded-full text-lg font-medium shadow-[0_8px_20px_rgba(255,255,255,0.1)] hover:shadow-[0_12px_25px_rgba(255,255,255,0.15)] transition-all bg-white hover:bg-white/90 text-foreground" data-testid="button-final-cta">
                Book a Consultation
              </Button>
            </FadeIn>
          </div>
        </section>
      </main>
      
      <footer className="py-8 border-t border-border/10 bg-foreground text-muted text-sm text-center">
        <div className="container mx-auto px-6 font-mono tracking-widest text-xs">
          &copy; {new Date().getFullYear()} ATMATA TECH. ALL RIGHTS RESERVED.
        </div>
      </footer>
    </div>
  );
}
