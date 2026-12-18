import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Lalezar, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ar } from "@/content/ar";
import { LocaleProvider } from "@/components/site/LocaleProvider";
import { MotionProvider } from "@/components/site/MotionProvider";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

const lalezar = Lalezar({ subsets: ["arabic"], weight: "400", variable: "--font-lalezar", display: "swap" });
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-plex-arabic",
  display: "swap",
});
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });

export const metadata: Metadata = {
  title: ar.meta.title,
  description: ar.meta.description,
  openGraph: { title: ar.meta.title, description: ar.meta.description, type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${lalezar.variable} ${plexArabic.variable} ${grotesk.variable}`}>
      <body className="antialiased">
        <LocaleProvider>
          <MotionProvider />
          <Header />
          <main>{children}</main>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
