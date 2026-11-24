import type { Metadata, Viewport } from "next";
import { Sora, Manrope } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/config/site";
import {
  buildOrganizationJsonLd,
  buildWebsiteJsonLd,
} from "@/lib/seo/metadata";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  weight: ["600", "700", "800"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: SITE_CONFIG.defaultSeoTitle,
    template: "%s | STRIV AUTOMATION",
  },
  description: SITE_CONFIG.defaultSeoDescription,
  keywords: [
    "STRIV Automation",
    "B2B automation products",
    "gate automation Calicut",
    "sliding gate automation",
    "swing gate automation",
    "roller gate automation",
    "shutter motors Kerala",
    "curtain motors B2B",
    "digital door locks commercial",
    "zipscreen automation India",
    "access products Calicut",
  ],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.defaultSeoTitle,
    description: SITE_CONFIG.defaultSeoDescription,
    images: [
      {
        url: "/images/hero-gate.jpg",
        width: 1200,
        height: 630,
        alt: "STRIV AUTOMATION — B2B Automation & Access Products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.defaultSeoTitle,
    description: SITE_CONFIG.defaultSeoDescription,
    images: ["/images/hero-gate.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0A2240",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = buildOrganizationJsonLd();
  const webJsonLd = buildWebsiteJsonLd();

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sora.variable} ${manrope.variable}`}
    >
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
