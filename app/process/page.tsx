import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionShell } from "@/components/section-shell";
import { processSteps } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Process",
  description:
    "Understand how Viscion works from discovery and strategy to design, development, testing, and launch support for digital projects in the Philippines.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <main>
      <PageHero
        eyebrow="Process"
        title="A clear working model built for alignment, quality, and momentum"
        description="Viscion follows a structured delivery process that helps teams reduce ambiguity, make better decisions early, and launch digital products with greater confidence."
      />
      <SectionShell className="bg-white dark:bg-slate-950">
        <div className="mx-auto max-w-6xl space-y-6">
          {processSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.step} delay={index * 0.04}>
                <div className="grid gap-6 rounded-[2rem] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-8 shadow-soft md:grid-cols-[0.35fr_1.65fr]">
                  <div className="rounded-[1.8rem] bg-slate-950 p-6 text-white">
                    <p className="type-label text-brand-100">Step {step.step}</p>
                    <div className="mt-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-brand-100"><Icon className="h-6 w-6" /></div>
                    <h2 className="mt-5 type-h2">{step.title}</h2>
                  </div>
                  <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-start">
                    <div>
                      <p className="type-body text-slate-600 dark:text-slate-300">{step.description}</p>
                      <p className="mt-4 type-body text-slate-600 dark:text-slate-300">
                        This phase keeps the project grounded in clear decisions, practical execution, and stakeholder visibility so progress remains credible from first workshop to final rollout.
                      </p>
                    </div>
                    <div className="rounded-[1.8rem] bg-slate-50 dark:bg-slate-900/70 p-6">
                      <p className="type-label text-brand">What clients can expect</p>
                      <ul className="mt-4 space-y-3 type-body text-slate-600 dark:text-slate-300">
                        <li>Focused communication and milestone visibility</li>
                        <li>Outputs designed for decision-making and momentum</li>
                        <li>Professional documentation and practical recommendations</li>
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
        title="Looking for a process that balances speed with quality?"
        description="Viscion works best with clients who value clarity, collaboration, and a structured path from discovery to launch."
      />
    </main>
  );
}
