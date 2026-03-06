import { ArrowRight, Building2, FolderCheck, Pill, Users, type LucideIcon } from "lucide-react";
import { CtaBanner } from "@/components/cta-banner";
import { AnimatedCounter } from "@/components/animated-counter";
import { HeroTypingHeadline } from "@/components/hero-typing-headline";
import { JsonLd } from "@/components/schema";
import { Reveal } from "@/components/reveal";
import { SectionIntro, SectionShell } from "@/components/section-shell";
import { Button } from "@/components/ui/button";
import { clientLogos, differentiators, faqs, industries, processSteps, services, siteConfig } from "@/lib/content";
import { buildMetadata, faqSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Home",
  description:
    "Viscion Technology Inc. is a premium web, app, UI/UX, and custom software development company in Balanga, Bataan serving clients across the Philippines.",
  path: "/",
});

export default function HomePage() {
  const heroStats: Array<{
    label: string;
    value: number;
    suffix?: string;
    icon: LucideIcon;
  }> = [
    { label: "Projects accomplished", value: 1989, icon: FolderCheck },
    { label: "Core industries served", value: 80, suffix: "+", icon: Building2 },
    { label: "Happy customers", value: 1021, icon: Users },
    { label: "Total vitamins tablet", value: 2009, icon: Pill },
  ];

  return (
    <main>
      <JsonLd data={faqSchema()} />
      <section className="relative flex min-h-screen items-center overflow-hidden bg-slate-950 px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="absolute inset-0 bg-hero-radial" />
        <div className="absolute inset-0 bg-grid-fade bg-[size:38px_38px] opacity-35" />
        <div className="absolute right-[8%] top-32 hidden h-64 w-64 rounded-full bg-brand/20 blur-3xl lg:block" />
        <div className="absolute left-[5%] top-1/3 hidden h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl lg:block" />
        <div className="relative mx-auto max-w-[90rem]">
          <Reveal className="relative z-10 mx-auto max-w-5xl text-center">
            <span className="type-label inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-brand-100">Balanga, Bataan • Philippines</span>
            <HeroTypingHeadline />
            <p className="type-lead mx-auto mt-7 max-w-3xl text-slate-300">{siteConfig.heroSubheadline}</p>
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href="mailto:viscion@viscion.tech">Send Inquiry</Button>
              <Button href="/contact" variant="ghost">Book a Consultation</Button>
              <Button href="/contact#quotation" variant="ghost">Request a Quotation</Button>
            </div>
            <div className="mx-auto mt-12 grid w-full max-w-4xl grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
              {heroStats.map((metric, index) => {
                const Icon = metric.icon;
                return (
                <div key={metric.label} className="rounded-[1.35rem] border border-white/10 bg-white/5 px-3 py-4 text-center backdrop-blur sm:rounded-[1.6rem] sm:px-5">
                  <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-xl border border-brand-200/30 bg-brand-400/12 text-brand-100">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="type-h3 text-white">
                    <AnimatedCounter value={metric.value} suffix={metric.suffix ?? ""} duration={1300 + index * 120} />
                  </div>
                  <div className="type-caption mt-1 text-slate-400">{metric.label}</div>
                </div>
              );})}
            </div>
          </Reveal>
        </div>
      </section>

      <SectionShell className="bg-white dark:bg-slate-950">
        <SectionIntro
          eyebrow="Services Overview"
          title="High-value digital services built for trust, usability, and growth"
          description="Viscion combines strategy, design, and engineering to create digital products that help Philippine organizations move faster and present themselves with confidence."
        />
        <div className="mx-auto grid max-w-[90rem] gap-6 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.slug} delay={index * 0.06}>
                <div className="group flex h-full flex-col rounded-[2rem] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-glow">
                  <div
                    className="flash-chip flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand"
                    style={{ animationDelay: `${index * 220}ms` }}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="type-h3 mt-6 text-slate-950 dark:text-slate-100">{service.title}</h3>
                  <p className="type-body mt-4 flex-1 text-slate-600 dark:text-slate-300">{service.summary}</p>
                  <a href="/services" className="type-ui mt-6 inline-flex items-center gap-2 font-semibold text-brand">See deliverables <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </SectionShell>

      <SectionShell className="bg-mist dark:bg-slate-900">
        <SectionIntro
          eyebrow="Why Choose Viscion"
          title="A Philippine technology partner that combines enterprise credibility with startup speed"
          description="Viscion is built for organizations that need more than code. We help translate goals into modern digital products with structure, polish, and long-term thinking."
        />
        <div className="mx-auto grid max-w-[90rem] gap-6 md:grid-cols-2 xl:grid-cols-3">
          {differentiators.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="rounded-[2rem] border border-white bg-white dark:bg-slate-950 p-7 shadow-soft">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white"><Icon className="h-5 w-5" /></div>
                  <h3 className="type-h3 mt-5 text-slate-950 dark:text-slate-100">{item.title}</h3>
                  <p className="type-body mt-3 text-slate-600 dark:text-slate-300">{item.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </SectionShell>

      <SectionShell className="bg-slate-950">
        <SectionIntro
          eyebrow="Industries We Serve"
          title="Built for public and private sector teams across the Philippines"
          description="From local institutions to growth-stage businesses, Viscion helps different sectors build digital systems that match their context, users, and service expectations."
          invert
        />
        <div className="mx-auto grid max-w-[90rem] gap-6 md:grid-cols-2 xl:grid-cols-3">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <Reveal key={industry.title} delay={index * 0.05}>
                <div className="rounded-[2rem] border border-white/10 bg-white/5 p-7 backdrop-blur">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-brand-100"><Icon className="h-5 w-5" /></div>
                  <h3 className="type-h3 mt-5 text-white">{industry.title}</h3>
                  <p className="type-body mt-3 text-slate-300">{industry.summary}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </SectionShell>

      <SectionShell className="bg-white dark:bg-slate-950">
        <SectionIntro
          eyebrow="Process"
          title="A disciplined workflow from planning to launch"
          description="Strong digital execution depends on clarity, not guesswork. Our process keeps stakeholders aligned while protecting quality and momentum."
        />
        <div className="mx-auto grid max-w-[90rem] gap-6 lg:grid-cols-3">
          {processSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.step} delay={index * 0.05}>
                <div className="rounded-[2rem] border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-6">
                  <div className="flex items-center justify-between">
                    <span className="type-label text-brand">{step.step}</span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-soft"><Icon className="h-4 w-4" /></div>
                  </div>
                  <h3 className="type-h3 mt-5 text-slate-950 dark:text-slate-100">{step.title}</h3>
                  <p className="type-body mt-3 text-slate-600 dark:text-slate-300">{step.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </SectionShell>

      <SectionShell className="bg-mist dark:bg-slate-900">
        <SectionIntro
          eyebrow="Client Readiness"
          title="Placeholder client credibility block, ready for real brands later"
          description="These neutral placeholders show where future client, institutional, or partner logos can be displayed without undermining the premium feel of the site today."
        />
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {clientLogos.map((name, index) => (
            <Reveal key={name} delay={index * 0.04}>
              <div className="type-label flex h-24 items-center justify-center rounded-[1.75rem] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-400 grayscale shadow-soft">
                {name}
              </div>
            </Reveal>
          ))}
        </div>
      </SectionShell>

      <SectionShell className="bg-white dark:bg-slate-950">
        <SectionIntro
          eyebrow="FAQ"
          title="Answers for teams planning a serious digital project"
          description="These frequently asked questions are written to support client trust, procurement conversations, and SEO visibility for service-based searches in the Philippines."
        />
        <div className="mx-auto max-w-4xl space-y-4">
          {faqs.map((faq, index) => (
            <Reveal key={faq.question} delay={index * 0.05}>
              <details className="group rounded-[1.8rem] border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-6 shadow-soft">
                <summary className="type-h3 cursor-pointer list-none pr-8 text-slate-950 dark:text-slate-100 marker:hidden">{faq.question}</summary>
                <p className="type-body mt-4 text-slate-600 dark:text-slate-300">{faq.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </SectionShell>

      <CtaBanner
        title="Ready to build with a trusted technology partner in the Philippines?"
        description="Whether you need a polished website, a full web platform, a mobile app, or custom software for your organization, Viscion is ready to scope the right next step."
      />
    </main>
  );
}
