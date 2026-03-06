import Link from "next/link";
import { navigation, services, siteConfig } from "@/lib/content";
import { BrandMark } from "@/components/brand-mark";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 text-white">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.9fr_1fr] lg:px-8">
        <div>
          <BrandMark className="mb-5" />
          <p className="type-body max-w-md text-white/70">
            Premium web, app, UI/UX, and custom software development for organizations that need credible digital execution in Balanga, Bataan and across the Philippines.
          </p>
        </div>
        <div>
          <h3 className="type-label text-white/50">Navigation</h3>
          <ul className="type-ui mt-5 space-y-3 text-white/75">
            {navigation.map((item) => (
              <li key={item.href}><Link href={item.href} className="transition hover:text-white">{item.label}</Link></li>
            ))}
          </ul>
          <div className="mt-8">
            <h3 className="type-label text-white/50">Resources</h3>
            <ul className="type-ui mt-5 space-y-3 text-white/75">
              {[
                { label: "Terms and Conditions", href: "/terms-and-conditions" },
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "User Guide", href: "/user-guide" },
              ].map((item) => (
                <li key={item.href}><Link href={item.href} className="transition hover:text-white">{item.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div>
          <h3 className="type-label text-white/50">Contact</h3>
          <div className="type-ui mt-5 space-y-3 text-white/75">
            <p>{siteConfig.addressLines.map((line) => <span key={line} className="block">{line}</span>)}</p>
            <p><a href={`mailto:${siteConfig.email}`} className="transition hover:text-white">{siteConfig.email}</a></p>
            <p><a href={`tel:${siteConfig.phoneIntl}`} className="transition hover:text-white">{siteConfig.phone}</a></p>
            <p><a href={siteConfig.mapLink} className="transition hover:text-white" target="_blank" rel="noreferrer">View on Google Maps</a></p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {services.slice(0, 4).map((service) => (
              <span key={service.slug} className="type-caption rounded-full border border-white/10 px-3 py-1 text-white/55">{service.title}</span>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="type-label text-white/55">Appearance</p>
            <ThemeToggle className="mt-3" />
          </div>
        </div>
      </div>
      <div className="type-label border-t border-white/10 px-4 py-5 text-center text-white/40 sm:px-6 lg:px-8">
        Viscion Technology Inc. • Balanga, Bataan • Philippines
      </div>
    </footer>
  );
}
