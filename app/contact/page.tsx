import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionShell } from "@/components/section-shell";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/content";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact Viscion Technology Inc. for inquiries, consultation requests, quotations, and project discussions in Balanga, Bataan and across the Philippines.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Start a serious conversation about your next digital project"
        description="Reach out for inquiries, consultations, quotation requests, or partnership discussions. Viscion is ready to help shape the right next step."
        secondaryCta="mailto:viscion@viscion.tech"
      />
      <SectionShell className="bg-white dark:bg-slate-950" id="quotation">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <Reveal>
            <ContactForm />
          </Reveal>
          <Reveal delay={0.08}>
            <div className="space-y-6 rounded-[2rem] border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-8 shadow-soft">
              <div>
                <p className="type-label text-brand">Viscion Technology Inc.</p>
                <h2 className="mt-4 type-h2 text-slate-950 dark:text-slate-100">Contact details and location</h2>
              </div>
              <div className="grid gap-5">
                <div className="flex gap-4 rounded-[1.6rem] bg-white dark:bg-slate-950 p-5">
                  <MapPin className="mt-1 h-5 w-5 text-brand" />
                  <div>
                    <p className="font-semibold text-slate-950 dark:text-slate-100">Business address</p>
                    <p className="mt-2 type-body text-slate-600 dark:text-slate-300">{siteConfig.address}</p>
                  </div>
                </div>
                <div className="flex gap-4 rounded-[1.6rem] bg-white dark:bg-slate-950 p-5">
                  <Mail className="mt-1 h-5 w-5 text-brand" />
                  <div>
                    <p className="font-semibold text-slate-950 dark:text-slate-100">Email</p>
                    <a href={`mailto:${siteConfig.email}`} className="mt-2 block text-sm text-slate-600 dark:text-slate-300 transition hover:text-brand">{siteConfig.email}</a>
                  </div>
                </div>
                <div className="flex gap-4 rounded-[1.6rem] bg-white dark:bg-slate-950 p-5">
                  <Phone className="mt-1 h-5 w-5 text-brand" />
                  <div>
                    <p className="font-semibold text-slate-950 dark:text-slate-100">Phone</p>
                    <a href={`tel:${siteConfig.phoneIntl}`} className="mt-2 block text-sm text-slate-600 dark:text-slate-300 transition hover:text-brand">{siteConfig.phone}</a>
                  </div>
                </div>
              </div>
              <div className="overflow-hidden rounded-[1.8rem] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
                <div className="flex min-h-72 items-end bg-[linear-gradient(160deg,_rgba(63,72,203,0.18),_rgba(9,17,31,0.92))] p-6">
                  <div>
                    <p className="type-label text-brand-100">Map access</p>
                    <h3 className="mt-3 type-h3 text-white">Balanga, Bataan office</h3>
                    <p className="mt-3 max-w-sm type-body text-slate-200">Open the Google Maps link for directions to Viscion Technology Inc. at 3F The Bunker, San Jose Tenejero District 2, City of Balanga, Bataan.</p>
                    <a href={siteConfig.mapLink} target="_blank" rel="noreferrer" className="type-button mt-5 inline-flex rounded-full border border-white/15 bg-white/10 px-5 py-3 text-white transition hover:bg-white/15">Open map</a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </SectionShell>
    </main>
  );
}
