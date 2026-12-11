import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Geist_Mono } from "next/font/google";
import { MotionProvider } from "@/components/ui/motion";
import "./globals.css";

// Dropa: same font files and setup as the Sellit site (E-com Web)
const dropa = localFont({
  src: [
    { path: "./fonts/dropa-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/dropa-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/dropa-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/dropa-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-dropa",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const description =
  "Avoid social media vendor scams. Transact safely with vendors using a Pay ID. The vendor gets paid only after the customer has confirmed delivery of the product.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.drimod.tech"),
  title: "Drimod | Trust Every Transaction",
  description,
  keywords: [
    "Drimod",
    "escrow",
    "Pay ID",
    "PayID",
    "social media vendor scams",
    "safe online payments Nigeria",
    "buy and sell on Instagram",
    "buy and sell on WhatsApp",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    title: "Drimod | Trust Every Transaction",
    description,
    url: "https://www.drimod.tech",
    siteName: "Drimod",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Drimod | Trust Every Transaction",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#062831",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dropa.variable} ${mono.variable}`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
