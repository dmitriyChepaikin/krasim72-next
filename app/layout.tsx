import type { Metadata, Viewport } from "next";
import { Manrope, Unbounded } from "next/font/google";
import "./globals.css";
import { localBusinessJsonLd } from "@/components/json-ld";
import { Footer, Header, QuickContact, Reveal } from "@/components/site";
import { company } from "@/lib/site-data";

const manrope = Manrope({ subsets: ["cyrillic", "latin"], variable: "--font-sans" });
const unbounded = Unbounded({ subsets: ["cyrillic", "latin"], variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: { default: "Порошковая покраска в Тюмени - Полимерные покрытия", template: "%s | Полимерные покрытия" },
  description: "Порошковая покраска металла в Тюмени: полный цикл, палитра RAL, гарантия качества. Расчёт стоимости за 15 минут.",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: company.name,
    url: "/",
    title: "Порошковая покраска металла в Тюмени | Полимерные покрытия",
    description: "Порошковая покраска металла, профиля, дисков и дверей в Тюмени: полный цикл, палитра RAL, гарантия 3 года. Расчёт стоимости за 15 минут.",
    images: [{ url: "/images/hero.jpg", alt: "Порошковая покраска металла в Тюмени" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Порошковая покраска металла в Тюмени | Полимерные покрытия",
    description: "Порошковая покраска металла, профиля, дисков и дверей в Тюмени: полный цикл, палитра RAL, гарантия 3 года.",
    images: ["/images/hero.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body className={`${manrope.variable} ${unbounded.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }} />
        <Header />
        <main>{children}</main>
        <Footer />
        <QuickContact />
        <Reveal />
      </body>
    </html>
  );
}
