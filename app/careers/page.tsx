import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionShell } from "@/components/section-shell";
import { Button } from "@/components/ui/button";
import { buildMetadata } from "@/lib/seo";
import { jobOpenings } from "@/lib/content";

export const metadata = buildMetadata({
  title: "Careers",
  description:
    "Explore careers at Viscion Technology Inc. including design, development, and project coordination roles for a growing Philippine technology company.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <main>
      <PageHero
        eyebrow="Careers"
        title="Build meaningful digital work with a team focused on quality, clarity, and modern execution"
        description="Viscion is building a culture around thoughtful design, disciplined engineering, and professional collaboration for clients across the Philippines."
      />
      <SectionShell className="bg-white dark:bg-slate-950">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <div className="rounded-[2rem] border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-8 shadow-soft">
              <span className="type-label inline-flex rounded-full bg-brand-50 px-4 py-1.5 text-brand-700">Culture</span>
              <h2 className="mt-5 type-h2 text-slate-950 dark:text-slate-100">A serious environment for people who care about the work</h2>
              <p className="mt-5 type-body text-slate-600 dark:text-slate-300">
                We value strong communication, intentional design, maintainable code, and work that can stand confidently in front of decision-makers, clients, and users.
              </p>
              <p className="mt-4 type-body text-slate-600 dark:text-slate-300">
                If you are thoughtful, reliable, and motivated by building modern digital experiences with real business value, Viscion may be a fit.
              </p>
            </div>
          </Reveal>
          <div className="space-y-5">
            {jobOpenings.length > 0 ? (
              jobOpenings.map((job, index) => (
                <Reveal key={job.title} delay={index * 0.05}>
                  <article className="rounded-[2rem] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-7 shadow-soft">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h2 className="type-h3 text-slate-950 dark:text-slate-100">{job.title}</h2>
                        <p className="mt-2 type-label text-brand">{job.type} • {job.location}</p>
                      </div>
                      <Button href={`mailto:viscion@viscion.tech?subject=${encodeURIComponent(`Application: ${job.title}`)}`} variant="secondary">Apply</Button>
                    </div>
                    <p className="mt-5 type-body text-slate-600 dark:text-slate-300">{job.summary}</p>
                  </article>
                </Reveal>
              ))
            ) : (
              <Reveal>
                <div className="rounded-[2rem] border border-dashed border-slate-300 bg-slate-50 dark:bg-slate-900/70 p-8 text-center shadow-soft">
                  <h2 className="type-h3 text-slate-950 dark:text-slate-100">No openings published yet</h2>
                  <p className="mt-4 type-body text-slate-600 dark:text-slate-300">This section is structured so open roles can be added quickly. In the meantime, qualified candidates may still send an introduction.</p>
                  <Button href="mailto:viscion@viscion.tech" className="mt-6">Send a General Application</Button>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </SectionShell>
      <CtaBanner
        title="Interested in working with Viscion?"
        description="Send your resume, portfolio, and a short note about the kind of work you want to do. We are especially interested in people who care about polish, quality, and clear thinking."
      />
    </main>
  );
}
