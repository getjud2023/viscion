import type { Metadata } from "next";
import { faqs, services, siteConfig } from "@/lib/content";

export function buildMetadata({
  title,
  description,
  path = "/",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;
  const url = new URL(path, siteConfig.url).toString();

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
      apple: "/favicon.svg",
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: "en_PH",
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} social preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/twitter-image"],
    },
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    telephone: siteConfig.phoneIntl,
    address: {
      "@type": "PostalAddress",
      streetAddress: "3F The Bunker, San Jose Tenejero District 2",
      addressLocality: "City of Balanga",
      addressRegion: "Bataan",
      postalCode: "2100",
      addressCountry: "PH",
    },
    areaServed: "Philippines",
    sameAs: [siteConfig.mapLink],
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    telephone: siteConfig.phoneIntl,
    image: `${siteConfig.url}/logo.svg`,
    logo: `${siteConfig.url}/logo.svg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "3F The Bunker, San Jose Tenejero District 2",
      addressLocality: "City of Balanga",
      addressRegion: "Bataan",
      postalCode: "2100",
      addressCountry: "PH",
    },
    areaServed: ["Balanga", "Bataan", "Philippines"],
    map: siteConfig.mapLink,
  };
}

export function servicesSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((service, index) => ({
      "@type": "Service",
      position: index + 1,
      name: service.title,
      description: service.summary,
      provider: {
        "@type": "Organization",
        name: siteConfig.name,
      },
      areaServed: "Philippines",
    })),
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
