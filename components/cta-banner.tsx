import { Button } from "@/components/ui/button";
import { SectionShell } from "@/components/section-shell";

export function CtaBanner({ title, description }: { title: string; description: string }) {
  return (
    <SectionShell>
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,_#081124,_#141f48_55%,_#3F48CB)] px-8 py-10 shadow-glow sm:px-10 lg:px-14 lg:py-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="type-label inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-brand-100">Start with clarity</span>
            <h2 className="type-h2 mt-6 text-white">{title}</h2>
            <p className="type-lead mt-5 text-slate-200">{description}</p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button href="/contact">Book a Consultation</Button>
            <Button href="mailto:viscion@viscion.tech" variant="ghost">Send Inquiry</Button>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
