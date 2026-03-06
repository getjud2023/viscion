import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

const base =
  "type-button group relative inline-flex h-12 shrink-0 items-center justify-center self-start overflow-hidden whitespace-nowrap rounded-full px-6 transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent";

const variants = {
  primary: "bg-brand text-white shadow-glow hover:-translate-y-0.5 hover:bg-brand-400",
  secondary: "border border-slate-300/70 bg-white text-slate-900 hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100",
  ghost: "border border-white/15 bg-white/5 text-white hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10",
  dark: "border border-slate-800 bg-ink text-white hover:-translate-y-0.5 hover:bg-slate-900",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");
  const props = {
    className: cn(base, variants[variant], className),
  };

  if (isExternal) {
    return (
      <a href={href} {...props} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>
        <span className="relative z-10">{children}</span>
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent_20%,rgba(255,255,255,0.22)_50%,transparent_80%)] opacity-0 transition-all duration-700 group-hover:translate-x-full group-hover:opacity-100"
        />
      </a>
    );
  }

  return (
    <Link href={href} {...props}>
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent_20%,rgba(255,255,255,0.22)_50%,transparent_80%)] opacity-0 transition-all duration-700 group-hover:translate-x-full group-hover:opacity-100"
      />
    </Link>
  );
}
