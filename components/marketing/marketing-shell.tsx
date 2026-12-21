"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { MarketingNavbar } from "@/components/marketing/navbar";
import { MarketingFooter } from "@/components/marketing/footer";
import { DemoCustomizationModal } from "@/components/marketing/demo-customization-modal";

interface MarketingDemoContextValue {
  openDemoModal: () => void;
}

const MarketingDemoContext = createContext<MarketingDemoContextValue>({
  openDemoModal: () => {},
});

export function useMarketingDemoModal() {
  return useContext(MarketingDemoContext);
}

/**
 * Shared marketing layout shell providing consistent navbar, footer, and demo booking modal
 * across the homepage and all marketing subpages.
 */
export function MarketingShell({ children }: { children: ReactNode }) {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  const openDemoModal = () => setIsDemoModalOpen(true);
  const closeDemoModal = () => setIsDemoModalOpen(false);

  return (
    <MarketingDemoContext.Provider value={{ openDemoModal }}>
      <MarketingNavbar onOpenDemoModal={openDemoModal} />
      <main className="flex-1">{children}</main>
      <MarketingFooter onOpenDemoModal={openDemoModal} />
      <DemoCustomizationModal isOpen={isDemoModalOpen} onClose={closeDemoModal} />
    </MarketingDemoContext.Provider>
  );
}

