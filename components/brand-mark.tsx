import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function BrandMark({ compact = false, inverse = false, className }: { compact?: boolean; inverse?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-3", className)} aria-label="Viscion Technology Inc. home">
      <span
        className={cn(
          "relative inline-flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl p-0.5 backdrop-blur",
          inverse
            ? "border border-white/20 bg-white/10 shadow-glow"
            : "border border-slate-300/90 bg-white shadow-soft dark:border-white/25 dark:bg-white/10 dark:shadow-glow",
        )}
      >
        <Image
          src="/logo.svg"
          alt="Viscion logo mark"
          width={48}
          height={48}
          className="h-full w-full object-contain"
          priority
        />
      </span>
      {!compact && (
        <span className="hidden flex-col leading-none sm:flex">
          <span className={cn("whitespace-nowrap font-display text-lg font-semibold tracking-[0.14em]", inverse ? "text-white" : "text-slate-900 dark:text-white")}>VISCION</span>
          <span className={cn("whitespace-nowrap text-[0.68rem] uppercase tracking-[0.26em]", inverse ? "text-white/78" : "text-slate-600 dark:text-white/78")}>Technology Inc.</span>
        </span>
      )}
    </Link>
  );
}
