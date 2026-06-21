import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/lib/brand-content";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: "Rykas Inc | Free Amazon Channel Snapshot for Consumer Brands",
  description: siteConfig.description,
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Rykas Inc | Free Amazon Channel Snapshot for Consumer Brands",
    description: siteConfig.description,
    url: "/",
    siteName: "Rykas Inc",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Rykas Inc | Free Amazon Channel Snapshot for Consumer Brands",
    description: siteConfig.description
  },
  robots: {
    index: true,
    follow: true
  },
  category: "business services"
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#171b1f"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
