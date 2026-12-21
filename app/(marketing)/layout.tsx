import type { Metadata } from "next";
import { MarketingShell } from "@/components/marketing/marketing-shell";

export const metadata: Metadata = {
  title: "GroundUp — Construction Management Software",
  description: "Plan projects, manage sites, handle procurement, track materials and keep your entire construction workflow connected in one place.",
  keywords: [
    "construction management software",
    "site procurement",
    "material request tracking",
    "goods receipt note",
    "purchase orders",
    "inventory management for contractors",
    "construction ERP",
    "builder operations platform"
  ],
  openGraph: {
    title: "GroundUp — Construction Management Software",
    description: "Plan projects, manage sites, handle procurement, track materials and keep your entire construction workflow connected in one place.",
    url: "https://groundup.app",
    siteName: "GroundUp",
    images: [
      {
        url: "/logo/logo.png",
        width: 1200,
        height: 630,
        alt: "GroundUp Construction Management Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GroundUp — Construction Management Software",
    description: "Plan projects, manage sites, handle procurement, track materials and keep your entire construction workflow connected in one place.",
    images: ["/logo/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://groundup.app/#organization",
      "name": "GroundUp",
      "url": "https://groundup.app",
      "logo": "https://groundup.app/logo/logo.png",
      "description": "Enterprise procurement and construction management software platform built for modern contractors and site teams."
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://groundup.app/#software",
      "name": "GroundUp Construction Management",
      "operatingSystem": "All",
      "applicationCategory": "BusinessApplication",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "ratingCount": "1280"
      }
    }
  ]
};

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MarketingShell>{children}</MarketingShell>
    </div>
  );
}
