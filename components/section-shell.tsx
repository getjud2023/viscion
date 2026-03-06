import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function SectionShell({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return <section id={id} className={cn("px-4 py-24 sm:px-6 lg:px-8 lg:py-32", className)}>{children}</section>;
}

export function SectionIntro({ eyebrow, title, description, invert = false }: { eyebrow: string; title: string; description: string; invert?: boolean }) {
  return (
    <div className="mx-auto mb-16 max-w-4xl text-center lg:mb-20">
      <span className={cn("type-label inline-flex rounded-full px-4 py-1.5", invert ? "bg-white/10 text-brand-100" : "bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-200")}>{eyebrow}</span>
      <h2 className={cn("type-h2 mt-6", invert ? "text-white" : "text-slate-950 dark:text-slate-100")}>{title}</h2>
      <p className={cn("type-lead mx-auto mt-6", invert ? "text-slate-300" : "text-slate-600 dark:text-slate-300")}>{description}</p>
    </div>
  );
}
