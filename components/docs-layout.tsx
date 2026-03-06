import Link from "next/link";
import { ArrowRight, BookOpenText, FileCheck2, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type TocItem = {
  id: string;
  label: string;
};

export function DocsShell({
  children,
  toc,
  title,
  description,
}: {
  children: ReactNode;
  toc: TocItem[];
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto grid max-w-[90rem] gap-8 lg:grid-cols-[0.34fr_0.66fr] xl:gap-12">
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900/70">
          <p className="type-label text-brand">On this page</p>
          <h2 className="mt-4 type-h3 text-slate-950 dark:text-slate-100">{title}</h2>
          <p className="mt-3 type-body text-slate-600 dark:text-slate-300">{description}</p>
          <nav className="mt-6 space-y-2" aria-label={`${title} table of contents`}>
            {toc.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="type-ui flex items-center justify-between rounded-2xl border border-transparent px-4 py-3 text-slate-700 transition hover:border-brand-200 hover:bg-white hover:text-slate-950 dark:text-slate-300 dark:hover:border-brand-900/50 dark:hover:bg-slate-950 dark:hover:text-white"
              >
                <span>{item.label}</span>
                <ArrowRight className="h-4 w-4 text-brand" />
              </a>
            ))}
          </nav>
        </div>
      </aside>
      <div className="space-y-6">{children}</div>
    </div>
  );
}

export function DocsSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 rounded-[2rem] border border-slate-200 bg-white p-7 shadow-soft dark:border-slate-800 dark:bg-slate-950 sm:p-8"
    >
      <h2 className="type-h3 text-slate-950 dark:text-slate-100">{title}</h2>
      <div className="mt-5 space-y-4 type-body text-slate-600 dark:text-slate-300">{children}</div>
    </section>
  );
}

export function DocsBulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-2 h-2.5 w-2.5 rounded-full bg-brand" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

type GuideCardItem = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export function GuideCardGrid({ items }: { items: GuideCardItem[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="group rounded-[2rem] border border-slate-200 bg-white p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-glow dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand dark:bg-brand-900/30 dark:text-brand-100">
              <Icon className="h-6 w-6" />
            </div>
            <h2 className="mt-6 type-h3 text-slate-950 dark:text-slate-100">{item.title}</h2>
            <p className="mt-3 type-body text-slate-600 dark:text-slate-300">{item.description}</p>
            <span className="type-ui mt-5 inline-flex items-center gap-2 font-semibold text-brand">
              Open guide
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </span>
          </a>
        );
      })}
    </div>
  );
}

type StepItem = {
  title: string;
  body: string;
};

export function GuideSteps({
  id,
  title,
  description,
  icon: Icon,
  steps,
  note,
}: {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  steps: StepItem[];
  note?: string;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 rounded-[2rem] border border-slate-200 bg-white p-7 shadow-soft dark:border-slate-800 dark:bg-slate-950 sm:p-8"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand dark:bg-brand-900/30 dark:text-brand-100">
            <Icon className="h-6 w-6" />
          </div>
          <h2 className="mt-5 type-h3 text-slate-950 dark:text-slate-100">{title}</h2>
          <p className="mt-3 type-body text-slate-600 dark:text-slate-300">{description}</p>
        </div>
        <Link
          href="#top"
          className="type-ui inline-flex items-center gap-2 self-start rounded-full border border-slate-200 px-4 py-2 font-medium text-slate-700 transition hover:border-brand-300 hover:text-brand dark:border-slate-700 dark:text-slate-300 dark:hover:border-brand-800 dark:hover:text-brand-100"
        >
          Back to top
        </Link>
      </div>
      <div className="mt-8 space-y-4">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="rounded-[1.6rem] border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/70"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-950 text-base font-semibold text-white dark:bg-white dark:text-slate-950">
                {index + 1}
              </div>
              <div>
                <h3 className="type-ui text-lg font-semibold text-slate-950 dark:text-slate-100">{step.title}</h3>
                <p className="mt-2 type-body text-slate-600 dark:text-slate-300">{step.body}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {note ? (
        <div className="mt-6 rounded-[1.6rem] border border-amber-300/40 bg-amber-50 p-5 dark:border-amber-700/40 dark:bg-amber-950/20">
          <p className="type-label text-amber-700 dark:text-amber-300">Important</p>
          <p className="mt-3 type-body text-amber-900 dark:text-amber-100">{note}</p>
        </div>
      ) : null}
    </section>
  );
}

export const docsIcons = {
  terms: FileCheck2,
  privacy: ShieldCheck,
  guide: BookOpenText,
};

