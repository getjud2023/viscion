import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";

export function PageHero({ eyebrow, title, description, primaryCta = "/contact", secondaryCta = "/services" }: { eyebrow: string; title: string; description: string; primaryCta?: string; secondaryCta?: string }) {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="absolute inset-0 bg-hero-radial" />
      <div className="absolute inset-0 bg-grid-fade bg-[size:36px_36px] opacity-30" />
      <div className="relative mx-auto max-w-5xl text-center">
        <Reveal>
          <span className="type-label inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-brand-100">{eyebrow}</span>
          <h1 className="type-hero mx-auto mt-7 max-w-5xl text-white">{title}</h1>
          <p className="type-lead mx-auto mt-7 text-slate-300">{description}</p>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href={primaryCta}>Start a Project</Button>
            <Button href={secondaryCta} variant="ghost">Explore More</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
