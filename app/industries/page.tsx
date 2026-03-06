import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionShell } from "@/components/section-shell";
import { industries } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

const industryDetails: Record<string, string> = {
  "Government / LGU": "Support public service delivery with portals, workflow systems, record management, and digital experiences that improve transparency and efficiency.",
  Education: "Build websites, portals, enrollment systems, and internal tools that help schools and institutions communicate clearly and operate more smoothly.",
  "Corporate / Enterprise": "Modernize operations, support internal teams, and build digital platforms that strengthen efficiency and executive confidence.",
  Healthcare: "Create patient-friendly and operations-ready systems for scheduling, engagement, administrative workflows, and service touchpoints.",
  Retail: "Improve digital storefronts, customer engagement, and business systems that support sales, campaigns, and day-to-day coordination.",
  Startups: "Move from concept to launch with MVP-ready product design and development built for speed, clarity, and future iteration.",
};

export const metadata = buildMetadata({
  title: "Industries",
  description:
    "See how Viscion supports government, education, enterprise, healthcare, retail, and startup clients with modern digital solutions in the Philippines.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Industries"
        title="Digital solutions tailored to the needs of different sectors"
        description="Viscion adapts strategy, design, and technical execution to match the realities of each client environment, from public institutions to high-growth businesses."
      />
      <SectionShell className="bg-white dark:bg-slate-950">
        <div className="mx-auto grid max-w-7xl gap-6">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <Reveal key={industry.title} delay={index * 0.04}>
                <div className="grid gap-6 rounded-[2rem] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-8 shadow-soft lg:grid-cols-[0.65fr_1.35fr]">
                  <div className="rounded-[1.8rem] bg-slate-950 p-7 text-white">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-brand-100"><Icon className="h-6 w-6" /></div>
                    <h2 className="mt-6 type-h2">{industry.title}</h2>
                    <p className="mt-4 type-body text-slate-300">{industry.summary}</p>
                  </div>
                  <div className="grid gap-5 lg:grid-cols-2">
                    <div>
                      <p className="type-label text-brand">How Viscion helps</p>
                      <p className="mt-4 type-body text-slate-600 dark:text-slate-300">{industryDetails[industry.title]}</p>
                    </div>
                    <div className="rounded-[1.8rem] bg-slate-50 dark:bg-slate-900/70 p-6">
                      <p className="type-label text-slate-500 dark:text-slate-400">Typical priorities</p>
                      <ul className="mt-4 space-y-3 type-body text-slate-600 dark:text-slate-300">
                        <li>Clear digital experience for users and stakeholders</li>
                        <li>Reliable workflows and scalable architecture</li>
                        <li>Professional presentation and stronger trust signals</li>
                        <li>Practical alignment with operational reality in the Philippines</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </SectionShell>
      <CtaBanner
        title="Need industry-specific direction for your digital initiative?"
        description="Viscion can scope your project around user needs, internal process, and sector expectations so the solution fits your organization instead of staying generic."
      />
    </main>
  );
}
