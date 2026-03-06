import { ArrowRight } from "lucide-react";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { JsonLd } from "@/components/schema";
import { Reveal } from "@/components/reveal";
import { SectionShell } from "@/components/section-shell";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/content";
import { buildMetadata, servicesSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Services",
  description:
    "Explore Viscion's mobile app development, web app development, UI/UX design, website development, and custom software solutions for organizations in the Philippines.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <main>
      <JsonLd data={servicesSchema()} />
      <PageHero
        eyebrow="Services"
        title="Premium technology services for organizations that need more than generic builds"
        description="Each service line is structured to solve real operational and growth challenges while reinforcing long-term credibility, usability, and performance."
        secondaryCta="/contact"
      />
      <SectionShell className="bg-white dark:bg-slate-950">
        <div className="mx-auto grid max-w-7xl gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.slug} delay={index * 0.04}>
                <div className="grid gap-8 rounded-[2rem] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-8 shadow-soft lg:grid-cols-[0.9fr_1.1fr]">
                  <div>
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand"><Icon className="h-6 w-6" /></div>
                    <h2 className="mt-6 type-h2 text-slate-950 dark:text-slate-100">{service.title}</h2>
                    <p className="mt-4 type-body text-slate-600 dark:text-slate-300">{service.summary}</p>
                    <div className="mt-6 space-y-4 type-body text-slate-600 dark:text-slate-300">
                      <div>
                        <p className="font-semibold text-slate-950 dark:text-slate-100">Problem solved</p>
                        <p>{service.problem}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-950 dark:text-slate-100">Ideal client</p>
                        <p>{service.idealClient}</p>
                      </div>
                    </div>
                  </div>
                  <div className="grid gap-6 lg:grid-cols-2">
                    <div className="rounded-[1.6rem] bg-slate-50 dark:bg-slate-900/70 p-6">
                      <p className="type-label text-brand">Key deliverables</p>
                      <ul className="mt-4 space-y-3 type-body text-slate-600 dark:text-slate-300">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex gap-3"><ArrowRight className="mt-1 h-4 w-4 text-brand" /> <span>{item}</span></li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-[1.6rem] bg-slate-950 p-6">
                      <p className="type-label text-brand-100">Business outcomes</p>
                      <ul className="mt-4 space-y-3 type-body text-slate-300">
                        {service.outcomes.map((item) => (
                          <li key={item} className="flex gap-3"><ArrowRight className="mt-1 h-4 w-4 text-brand-200" /> <span>{item}</span></li>
                        ))}
                      </ul>
                    </div>
                    <div className="lg:col-span-2 flex items-start gap-4 flex-col sm:flex-row">
                      <Button href="/contact">Discuss this service</Button>
                      <Button href="mailto:viscion@viscion.tech" variant="secondary">Request a Proposal</Button>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </SectionShell>
      <CtaBanner
        title="Need the right service mix for a larger initiative?"
        description="Many projects combine multiple Viscion services, such as UI/UX design plus web app development, or website development paired with a custom software roadmap."
      />
    </main>
  );
}
