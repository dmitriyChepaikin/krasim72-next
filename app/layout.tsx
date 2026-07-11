import type { Metadata, Viewport } from "next";
import { Manrope, Unbounded } from "next/font/google";
import "./globals.css";
import { Footer, Header, QuickContact, Reveal } from "@/components/site";

const manrope = Manrope({ subsets: ["cyrillic", "latin"], variable: "--font-sans" });
const unbounded = Unbounded({ subsets: ["cyrillic", "latin"], variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: new URL("https://krasim72.ru"),
  title: { default: "Порошковая покраска в Тюмени - Полимерные покрытия", template: "%s | Полимерные покрытия" },
  description: "Порошковая покраска металла в Тюмени: полный цикл, палитра RAL, гарантия качества. Расчёт стоимости за 15 минут.",
  openGraph: { type: "website", locale: "ru_RU", siteName: "Полимерные покрытия", images: ["/images/hero.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Полимерные покрытия",
    legalName: "ООО “Полимерные покрытия“",
    url: "https://krasim72.ru",
    telephone: "+7-3452-49-49-17",
    email: "info@krasim72.ru",
    image: "https://krasim72.ru/images/hero.jpg",
    logo: "https://krasim72.ru/images/logo-wordmark.png",
    address: { "@type": "PostalAddress", streetAddress: "ул. Тополиная, 6, офис 103", addressLocality: "Тюмень", addressCountry: "RU" },
    areaServed: "Тюмень и Тюменская область",
    priceRange: "₽₽",
    openingHours: "Mo-Fr 08:30-17:30",
  };
  return (
    <html lang="ru">
      <body className={`${manrope.variable} ${unbounded.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }} />
        <Header />
        <main>{children}</main>
        <Footer />
        <QuickContact />
        <Reveal />
      </body>
    </html>
  );
}
