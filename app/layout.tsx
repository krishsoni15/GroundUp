import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "../styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  preload: true,
});

export const metadata: Metadata = {
  title: "GroundUp — Construction Procurement & Site Operations OS",
  description:
    "Connect site engineers, project managers, purchase officers, and finance in real time — replacing scattered WhatsApp threads and Excel sheets with budget-controlled procurement.",
  icons: {
    icon: [{ url: "/logo/favicon.png", type: "image/png" }],
    apple: "/logo/favicon.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1120" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="theme-groundup">
      <body className={`${inter.variable} antialiased font-sans`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

