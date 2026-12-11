import { CONTACTS, MESSENGER_LINKS } from "@/lib/content";

export const siteUrl = "https://domocentrsar.ru";
export const siteName = "Домоцентр";
export const siteLocale = "ru_RU";

export const siteTitle = "Домоцентр — строительство домов под ключ в Саратове";

export const siteDescription =
  "Строительство и проектирование домов под ключ в Саратове и области из СИП-панелей и газобетона. Цена от 35 000 ₽/м², гарантия 5 лет, свои бригады.";

const phoneE164 = CONTACTS.phoneHref.replace("tel:", "");

export const business = {
  name: siteName,
  phone: CONTACTS.phone,
  phoneHref: CONTACTS.phoneHref,
  telephone: phoneE164,
  email: CONTACTS.email,
  address: CONTACTS.address,
  streetAddress: "ул. Аэропорт 30/6 ст9",
  addressLocality: "Саратов",
  addressRegion: "Саратовская область",
  addressCountry: "RU",
  city: "Саратов",
  logo: `${siteUrl}/images/logo2.jpg`,
  image: `${siteUrl}/images/hero.jpg`,
  sameAs: MESSENGER_LINKS.map((m) => m.href),
} as const;

const organizationId = `${siteUrl}/#organization`;

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "HomeAndConstructionBusiness"],
      "@id": organizationId,
      name: business.name,
      url: `${siteUrl}/`,
      logo: business.logo,
      image: business.image,
      telephone: business.telephone,
      email: business.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: business.streetAddress,
        addressLocality: business.addressLocality,
        addressRegion: business.addressRegion,
        addressCountry: business.addressCountry,
      },
      areaServed: [
        { "@type": "City", name: "Саратов" },
        { "@type": "AdministrativeArea", name: "Саратовская область" },
      ],
      sameAs: business.sameAs,
    },
    {
      "@type": "Service",
      name: "Строительство домов под ключ",
      serviceType: "Строительство домов",
      provider: { "@id": organizationId },
      areaServed: { "@type": "City", name: "Саратов" },
      description:
        "Строительство домов из СИП-панелей и газобетона под ключ в Саратове и Саратовской области.",
    },
    {
      "@type": "Service",
      name: "Проектирование домов",
      serviceType: "Проектирование домов",
      provider: { "@id": organizationId },
      areaServed: { "@type": "City", name: "Саратов" },
      description:
        "Проектирование и разработка проектов домов для строительства под ключ.",
    },
  ],
};
