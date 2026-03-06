import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionIntro, SectionShell } from "@/components/section-shell";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/content";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "Learn about Viscion Technology Inc., a Balanga, Bataan-based Philippine technology company focused on premium digital products, modern design, and dependable execution.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About Viscion"
        title="A premium Philippine technology company built to help organizations move forward digitally"
        description="Viscion Technology Inc. exists to help institutions, businesses, and modern teams turn operational goals into clear digital products, systems, and experiences they can trust."
      />
      <SectionShell className="bg-white dark:bg-slate-950">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-start">
          <Reveal>
            <div className="rounded-[2rem] border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-8 shadow-soft">
              <span className="type-label inline-flex rounded-full bg-brand-50 px-4 py-1.5 text-brand-700">Company Overview</span>
              <h2 className="mt-5 type-h2 text-slate-950 dark:text-slate-100">Trusted local presence, modern global-standard execution</h2>
              <p className="mt-5 type-body text-slate-600 dark:text-slate-300">
                Based in Balanga, Bataan, Viscion Technology Inc. is positioned as a serious digital partner for government offices, schools, healthcare organizations, startups, retail businesses, and corporate teams across the Philippines.
              </p>
              <p className="mt-4 type-body text-slate-600 dark:text-slate-300">
                We focus on building practical digital value through web apps, mobile apps, UI/UX systems, websites, and custom software solutions that improve credibility, streamline operations, and support long-term growth.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="grid gap-6 sm:grid-cols-2">
              {[
                ["Mission", "To help Philippine organizations adopt better digital systems and experiences through thoughtful strategy, strong design, and disciplined engineering."],
                ["Vision", "To become a trusted technology partner known for elevating how institutions and businesses in the Philippines build, launch, and scale digital solutions."],
                ["Why Viscion Exists", "Because many organizations need more than a vendor. They need a partner who can translate complexity into clear, credible digital execution."],
                ["Approach", "We balance business goals, user needs, and technical feasibility to create products that are polished, practical, and ready for real-world use."],
              ].map(([title, description]) => (
                <div key={title} className="rounded-[2rem] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 shadow-soft">
                  <h3 className="type-h3 text-slate-950 dark:text-slate-100">{title}</h3>
                  <p className="mt-3 type-body text-slate-600 dark:text-slate-300">{description}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </SectionShell>
      <SectionShell className="bg-mist dark:bg-slate-900">
        <SectionIntro
          eyebrow="Local Credibility"
          title="Philippine-rooted collaboration for teams that need reliability"
          description="Viscion is built to work well with institutional and business stakeholders that value responsiveness, clarity, and structured project delivery."
        />
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
          {[
            "Balanga, Bataan location for regional accessibility and local presence",
            "Professional communication suited for corporate and institutional engagements",
            "Modern product and design standards that help clients present with confidence",
          ].map((item, index) => (
            <Reveal key={item} delay={index * 0.05}>
              <div className="rounded-[2rem] border border-white bg-white dark:bg-slate-950 p-7 shadow-soft type-body text-slate-600 dark:text-slate-300">{item}</div>
            </Reveal>
          ))}
        </div>
        <div className="mx-auto mt-12 max-w-4xl rounded-[2rem] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-8 text-center shadow-soft">
          <p className="type-label text-brand">Office Location</p>
          <h3 className="mt-4 type-h2 text-slate-950 dark:text-slate-100">{siteConfig.address}</h3>
          <a href={siteConfig.mapLink} target="_blank" rel="noreferrer" className="mt-6 inline-flex rounded-full border border-slate-200 dark:border-slate-800 px-5 py-3 text-sm font-semibold text-slate-900 dark:text-slate-100 transition hover:border-brand-300 hover:text-brand">Open Google Maps</a>
        </div>
      </SectionShell>
      <CtaBanner
        title="Need a credible technology partner for your next project?"
        description="Viscion is ready to support websites, software platforms, mobile applications, and digital product initiatives across Balanga, Bataan and the wider Philippines."
      />
    </main>
  );
}
