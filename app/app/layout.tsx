import "./globals.css";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Lebenslauf-Checker – Lebenslauf-Check & Stellenanzeigen-Matching",
  description:
    "Kostenloser Lebenslauf-Check: Füge Lebenslauf und Stellenanzeige ein und erhalte eine Analyse. Premium: kompletter Rewrite.",
  metadataBase: new URL("https://lebenslauf-checker.de"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body className="min-h-screen bg-black text-white">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}