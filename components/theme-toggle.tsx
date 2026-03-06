"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export function ThemeToggle({ compact = false, className }: { compact?: boolean; className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = resolvedTheme === "dark";
  const title = isDark ? "Switch to light mode" : "Switch to dark mode";

  if (!mounted) {
    return (
      <span
        className={cn(
          compact
            ? "inline-flex h-10 w-10 rounded-full border border-white/15 bg-white/8"
            : "inline-flex h-11 w-full rounded-2xl border border-white/15 bg-white/8",
          className,
        )}
        aria-hidden
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        compact
          ? "inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/80 bg-white text-slate-700 transition hover:border-slate-400 hover:bg-slate-100 dark:border-white/20 dark:bg-white/8 dark:text-white dark:hover:border-white/40 dark:hover:bg-white/14"
          : "inline-flex h-11 w-full items-center justify-between rounded-2xl border border-white/15 bg-white/5 px-3 text-white transition hover:border-white/30 hover:bg-white/10 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-white/30 dark:hover:bg-white/10",
        className,
      )}
      aria-label={title}
      title={title}
    >
      <span className="inline-flex items-center gap-2">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/10">
          {isDark ? <Sun size={14} /> : <Moon size={14} />}
        </span>
        {!compact && <span className="type-ui font-medium">{isDark ? "Dark mode" : "Light mode"}</span>}
      </span>
      {!compact && <span className="type-caption text-white/60">Toggle</span>}
    </button>
  );
}
