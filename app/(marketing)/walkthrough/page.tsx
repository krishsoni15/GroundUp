import type { Metadata } from "next";
import { MarketingHomeView } from "@/components/marketing/marketing-home-view";

export const metadata: Metadata = {
  title: "GroundUp Product Walkthrough — 60s Overview",
  description:
    "Watch the 60-second widescreen walkthrough of GroundUp — Projects, purchasing, cost comparison, GRN, and accounts in one place.",
  openGraph: {
    title: "GroundUp Product Walkthrough — 60s Overview",
    description:
      "Projects, purchasing, approvals, and accounts in one place. Watch the 60s widescreen GroundUp walkthrough.",
    url: "https://groundup-landing.vercel.app/walkthrough",
    siteName: "GroundUp",
    images: [
      {
        url: "https://groundup-landing.vercel.app/images/launch-video-poster.jpg",
        width: 1920,
        height: 1080,
        alt: "GroundUp Product Walkthrough",
      },
    ],
    locale: "en_US",
    type: "video.other",
  },
  twitter: {
    card: "summary_large_image",
    title: "GroundUp Product Walkthrough — 60s Overview",
    description: "Projects, purchasing, approvals, and accounts in one place.",
    images: ["https://groundup-landing.vercel.app/images/launch-video-poster.jpg"],
  },
};

export default function WalkthroughPage() {
  return <MarketingHomeView initialVideoOpen />;
}

