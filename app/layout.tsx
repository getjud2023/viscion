import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "@/app/globals.css";
import { BackToTop } from "@/components/back-to-top";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/schema";
import { ThemeProvider } from "@/components/theme-provider";
import { localBusinessSchema, organizationSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/content";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: `${siteConfig.name} | Web, App, and Software Development in the Philippines`,
  description: siteConfig.description,
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  keywords: [
    "web development company Philippines",
    "software development company Philippines",
    "mobile app development Philippines",
    "web design company Philippines",
    "custom software solutions Philippines",
    "IT company in Bataan",
    "web development Balanga Bataan",
    "mobile app developer Bataan",
    "UI UX design Philippines",
    "web app development Philippines",
  ],
  openGraph: {
    title: `${siteConfig.name} | Web, App, and Software Development in the Philippines`,
    description: siteConfig.description,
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
    title: `${siteConfig.name} | Web, App, and Software Development in the Philippines`,
    description: siteConfig.description,
    images: ["/twitter-image"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-PH" suppressHydrationWarning>
      <body className={`${inter.variable} ${sora.variable}`}>
        <ThemeProvider>
          <JsonLd data={organizationSchema()} />
          <JsonLd data={localBusinessSchema()} />
          <SiteHeader />
          {children}
          <BackToTop />
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
