import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { DemoToast } from "@/components/DemoToast";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";
import "./polish.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
    : process.env.VERCEL_URL
      ? new URL(`https://${process.env.VERCEL_URL}`)
      : undefined,
  title: {
    default: "Alcohol You Later | Mobile Dry Bar",
    template: "%s | Alcohol You Later",
  },
  description: "We bring the bar. You bring the party. Explore Alcohol You Later events, drinks, locations, and private event booking.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Alcohol You Later | Mobile Dry Bar",
    description: "We bring the bar. You bring the party. Explore Alcohol You Later events, drinks, locations, and private event booking.",
    type: "website",
    siteName: "Alcohol You Later",
    images: [{ url: "/ayl/cheers.jpg", width: 4032, height: 3024, alt: "Alcohol You Later mobile dry bar glowing at night" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alcohol You Later | Mobile Dry Bar",
    description: "We bring the bar. You bring the party. Explore Alcohol You Later events, drinks, locations, and private event booking.",
    images: ["/ayl/cheers.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SiteHeader />
        {children}
        <SiteFooter />
        <MobileBottomNav />
        <DemoToast />
      </body>
    </html>
  );
}
