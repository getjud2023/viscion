"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === "light";

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > window.innerHeight * 0.5);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className={cn(
        "fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border shadow-[0_16px_42px_rgba(15,23,42,0.22)] backdrop-blur-xl transition-all duration-300 sm:bottom-6 sm:right-6",
        visible ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
        isLight
          ? "border-slate-200/90 bg-white/90 text-slate-900 hover:border-slate-300 hover:bg-white"
          : "border-white/12 bg-slate-950/78 text-white hover:border-white/24 hover:bg-slate-900/92",
      )}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
