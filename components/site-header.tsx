"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { primaryNavigation, siteConfig } from "@/lib/content";
import { cn } from "@/lib/utils";
import { BrandMark } from "@/components/brand-mark";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(pathname !== "/");
  const lastScrollY = useRef(0);
  const isHome = pathname === "/";
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === "light";
  const heroOverlay = isHome && !scrolled && !open;

  useEffect(() => {
    setOpen(false);
    setVisible(pathname !== "/");
    setScrolled(false);
  }, [pathname]);

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      setScrolled(y > 16);

      if (isHome && y < 20 && !open) {
        setVisible(false);
        lastScrollY.current = y;
        return;
      }

      if (y <= 20) {
        setVisible(true);
        lastScrollY.current = y;
        return;
      }

      if (y > lastScrollY.current + 4) {
        setVisible(false);
      } else if (y < lastScrollY.current - 4) {
        setVisible(true);
      }

      lastScrollY.current = y;
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    if (open) {
      setVisible(true);
    }
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-transform duration-300",
        visible ? "translate-y-0" : "-translate-y-full",
        heroOverlay
          ? "border-b border-white/8 bg-slate-950/52 shadow-[0_16px_46px_rgba(2,6,23,0.34)] backdrop-blur-2xl"
          : isLight
            ? "border-b border-slate-200/80 bg-white/88 shadow-[0_16px_46px_rgba(15,23,42,0.12)] backdrop-blur-2xl"
            : "border-b border-white/10 bg-slate-950/68 shadow-[0_16px_46px_rgba(2,6,23,0.46)] backdrop-blur-2xl",
      )}
    >
      <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-4 px-4 py-3 sm:px-6 xl:gap-6 xl:px-8">
        <BrandMark className="shrink-0" inverse={heroOverlay} />
        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-5 xl:flex 2xl:gap-7">
          {primaryNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative whitespace-nowrap text-sm font-medium transition after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full",
                "type-ui",
                heroOverlay
                  ? pathname === item.href
                    ? "text-white after:w-full"
                    : "text-white/78 hover:text-white"
                  : isLight
                    ? pathname === item.href
                      ? "text-brand after:w-full"
                      : "text-slate-700 hover:text-slate-950"
                    : pathname === item.href
                      ? "text-brand-100 after:w-full"
                      : "text-white/78 hover:text-white",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden xl:block">
          <div className="flex items-center gap-2 2xl:gap-3">
            <Button href="/contact" variant="primary" className="contact-cta px-5 2xl:px-6">Contact</Button>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className={cn(
            "inline-flex h-11 w-11 items-center justify-center rounded-full xl:hidden",
            heroOverlay
              ? "border border-white/15 bg-white/10 text-white"
              : isLight
                ? "border border-slate-200 bg-white text-slate-900"
                : "border border-white/15 bg-white/8 text-white",
          )}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      {open && (
        <div className={cn("backdrop-blur-2xl xl:hidden", isLight ? "border-t border-slate-200 bg-white/95" : "border-t border-white/10 bg-slate-950/92")}>
          <div className="mx-auto flex max-w-[90rem] flex-col px-4 py-4 sm:px-6">
            {primaryNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "type-ui rounded-2xl px-4 py-3 font-medium",
                  isLight
                    ? pathname === item.href
                      ? "bg-brand-50 text-brand"
                      : "text-slate-700"
                    : pathname === item.href
                      ? "bg-white/12 text-white"
                      : "text-white/75",
                )}
              >
                {item.label}
              </Link>
            ))}
            <Button href="/contact" variant="primary" className="contact-cta mt-3 self-stretch justify-center">Contact</Button>
          </div>
        </div>
      )}
    </header>
  );
}
