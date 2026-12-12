import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import YandexMetrika from "@/components/YandexMetrika";
import {
  siteDescription,
  siteLocale,
  siteName,
  siteTitle,
  siteUrl,
  structuredData,
} from "@/lib/site";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  openGraph: {
    type: "website",
    locale: siteLocale,
    siteName,
    url: `${siteUrl}/`,
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: `${siteUrl}/images/hero.jpg`,
        alt: "Домоцентр — строительство домов под ключ в Саратове",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [`${siteUrl}/images/hero.jpg`],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION || undefined,
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || undefined,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1f2a24",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={manrope.variable} data-scroll-behavior="smooth">
      <body>
        <JsonLd data={structuredData} />
        {children}
        <YandexMetrika />
      </body>
    </html>
  );
}
