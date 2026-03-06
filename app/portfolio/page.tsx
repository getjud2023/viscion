import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionShell } from "@/components/section-shell";
import { portfolioItems } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Portfolio",
  description:
    "Browse Viscion's portfolio structure with premium placeholder case studies covering government, education, healthcare, retail, startup, and enterprise digital projects.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <main>
      <PageHero
        eyebrow="Portfolio"
        title="Case study cards structured for credibility today and easy replacement tomorrow"
        description="This portfolio layout is ready for real project data, screenshots, and results while already presenting Viscion as a polished, enterprise-ready technology company."
      />
      <SectionShell className="bg-white dark:bg-slate-950">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {portfolioItems.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <article className="overflow-hidden rounded-[2rem] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-soft">
                <div className="relative h-56 overflow-hidden bg-[linear-gradient(135deg,_rgba(63,72,203,0.16),_rgba(9,17,31,0.95))]">
                  <div className="absolute inset-0 bg-grid-fade bg-[size:28px_28px] opacity-20" />
                  <div className="absolute inset-x-6 bottom-6 rounded-[1.5rem] border border-white/10 bg-white/10 p-4 backdrop-blur">
                    <p className="type-label text-brand-100">Image Placeholder</p>
                    <p className="type-ui mt-2 text-white/80">Replace this block with a project thumbnail, interface preview, or brand image later.</p>
                  </div>
                </div>
                <div className="p-7">
                  <p className="type-label text-brand">{item.industry}</p>
                  <h2 className="mt-4 type-h3 text-slate-950 dark:text-slate-100">{item.title}</h2>
                  <p className="mt-4 type-body text-slate-600 dark:text-slate-300">{item.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.servicesProvided.map((service) => (
                      <span key={service} className="type-caption rounded-full bg-brand-50 px-3 py-1 font-semibold text-brand-700">{service}</span>
                    ))}
                  </div>
                  <div className="mt-6 rounded-[1.5rem] bg-slate-50 dark:bg-slate-900/70 p-5">
                    <p className="type-label text-slate-500 dark:text-slate-400">Outcome / Impact</p>
                    <p className="mt-2 type-body text-slate-600 dark:text-slate-300">{item.impact}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </SectionShell>
      <CtaBanner
        title="Want to discuss a project with similar goals?"
        description="Share your sector, target users, and business objective. Viscion can recommend the right direction even if your final scope is still taking shape."
      />
    </main>
  );
}
