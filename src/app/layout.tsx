import type { Metadata, Viewport } from "next";
import { Newsreader } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/auth";

const newsreader = Newsreader({ subsets: ["latin"], variable: "--display-font", style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: "Shared EB Bill — Meter Management",
  description: "Split a single EB meter bill across homes with sub-meters.",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#0f172a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={newsreader.variable}>
      <body><AuthProvider>{children}</AuthProvider></body>
    </html>
  );
}
