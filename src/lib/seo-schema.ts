import { SEO_IMAGES, SERVICES, SITE, TEAM } from "./constants";
import type { VehicleDetail } from "./cars";

/** Stabile Entity-IDs. Nicht ändern, da externe Systeme sie referenzieren können. */
export const dealerId = `${SITE.url}/#autodealer`;
const websiteId = `${SITE.url}/#website`;
const homePageId = `${SITE.url}/#webpage`;

const dealerRef = { "@id": dealerId };

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: SITE.address.street,
  addressLocality: SITE.address.city,
  addressRegion: "Nordrhein-Westfalen",
  postalCode: SITE.address.zip,
  addressCountry: "DE",
};

/**
 * Serialisiert JSON-LD sicher für `<script>`-Tags. `<` wird maskiert, damit
 * externe Daten (z. B. Fahrzeugbeschreibungen) kein HTML einschleusen können.
 */
export const toJsonLd = (data: unknown) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

/**
 * Schlanker Händler-Knoten für Seiten, die per `@id` auf den Händler verweisen
 * (Fahrzeuge als `seller`, Ratgeber als `author`/`publisher`). So lösen die
 * Verweise auf der Seite selbst auf; das vollständige Profil steht auf Start-,
 * Über-uns- und Kontaktseite.
 */
export const generateDealerReferenceSchema = () => ({
  "@context": "https://schema.org",
  "@type": "AutoDealer",
  "@id": dealerId,
  name: SITE.name,
  legalName: SITE.legalName,
  url: SITE.url,
  telephone: SITE.phone,
  address: postalAddress,
});

export const generateOrganizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "AutoDealer",
  "@id": dealerId,
  name: SITE.name,
  alternateName: SITE.legalName,
  legalName: SITE.legalName,
  description: `${SITE.brandRelation} ${SITE.description}`,
  url: SITE.url,
  logo: `${SITE.url}${SITE.logo}`,
  image: [
    `${SITE.url}${SEO_IMAGES.dealership}`,
    `${SITE.url}${SEO_IMAGES.hero}`,
  ],
  telephone: SITE.phone,
  faxNumber: SITE.fax,
  email: SITE.email,
  foundingDate: String(SITE.foundingYear),
  founder: {
    "@type": "Person",
    name: "Ahmad Kaddoura",
  },
  vatID: "DE463320411",
  sameAs: [SITE.instagram, SITE.mobileDeUrl.split("#")[0], SITE.kleinanzeigenUrl],
  address: postalAddress,
  geo: {
    "@type": "GeoCoordinates",
    latitude: SITE.geo.latitude,
    longitude: SITE.geo.longitude,
  },
  hasMap: SITE.googleMapsSearchUrl,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "13:00",
    },
  ],
  currenciesAccepted: "EUR",
  knowsAbout: [
    "Volvo-Jahreswagen",
    "Volvo-Gebrauchtwagen",
    "Gebrauchtwagen",
    "Jahreswagen",
    "Fahrzeugankauf und Inzahlungnahme",
    "Fahrzeugzulassung",
    "Gebrauchtwagengarantie",
    "Fahrzeugexport",
  ],
  areaServed: [
    {
      "@type": "City",
      name: "Wuppertal",
      sameAs: "https://www.wikidata.org/wiki/Q2107",
    },
    {
      "@type": "AdministrativeArea",
      name: "Nordrhein-Westfalen",
    },
  ],
  knowsLanguage: SITE.languages,
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: SITE.phone,
      email: SITE.salesEmail,
      contactType: "sales",
      availableLanguage: SITE.languages,
      areaServed: "DE",
    },
    {
      "@type": "ContactPoint",
      telephone: SITE.phoneLandline,
      email: SITE.email,
      contactType: "customer service",
      availableLanguage: SITE.languages,
      areaServed: "DE",
    },
  ],
});

export const generateWebsiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": websiteId,
  url: SITE.url,
  name: SITE.name,
  description: SITE.description,
  image: `${SITE.url}${SEO_IMAGES.dealership}`,
  inLanguage: SITE.language,
  publisher: dealerRef,
});

export const generateHomePageSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": homePageId,
  url: SITE.url,
  name: `${SITE.name} – Volvo-Jahreswagen und Gebrauchtwagen in Wuppertal`,
  description: SITE.description,
  inLanguage: SITE.language,
  isPartOf: { "@id": websiteId },
  about: dealerRef,
  mainEntity: dealerRef,
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: `${SITE.url}${SEO_IMAGES.hero}`,
  },
  dateModified: SITE.contentLastModified,
});

export const generateContactPageSchema = () => ({
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${SITE.url}/kontakt#webpage`,
  url: `${SITE.url}/kontakt`,
  name: `Kontakt und Anfahrt – ${SITE.name} in Wuppertal`,
  inLanguage: SITE.language,
  isPartOf: { "@id": websiteId },
  about: dealerRef,
  mainEntity: dealerRef,
  dateModified: SITE.contentLastModified,
});

export const generateBreadcrumbSchema = (items: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

export const generateFAQSchema = (
  faqs: readonly { question: string; answer: string }[]
) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
});

const fuelTypeLabel = (car: VehicleDetail) =>
  car.isPluginHybrid ? "Plug-in-Hybrid (Benzin/Elektro)" : car.fuel;

/**
 * Car + Offer für eine echte Fahrzeugdetailseite. Alle Werte stammen aus dem
 * Carcuro-Bestand und werden auf der Seite sichtbar dargestellt.
 */
export const generateVehicleSchema = (car: VehicleDetail) => {
  const url = `${SITE.url}${car.href}`;
  return {
    "@context": "https://schema.org",
    "@type": "Car",
    "@id": `${url}#vehicle`,
    name: car.fullName,
    url,
    sku: car.number,
    image: car.images.slice(0, 10),
    brand: { "@type": "Brand", name: car.make },
    manufacturer: { "@type": "Organization", name: car.make },
    model: car.model,
    bodyType: car.bodyType,
    itemCondition: "https://schema.org/UsedCondition",
    mileageFromOdometer: {
      "@type": "QuantitativeValue",
      value: car.mileage,
      unitCode: "KMT",
    },
    ...(car.firstRegistration ? { dateVehicleFirstRegistered: car.firstRegistration } : {}),
    fuelType: fuelTypeLabel(car),
    ...(car.transmission ? { vehicleTransmission: car.transmission } : {}),
    ...(car.drive ? { driveWheelConfiguration: car.drive } : {}),
    ...(car.doors ? { numberOfDoors: car.doors } : {}),
    ...(car.seats ? { seatingCapacity: car.seats } : {}),
    ...(car.color ? { color: car.color } : {}),
    ...(car.interior ? { vehicleInteriorType: car.interior } : {}),
    ...(car.previousOwners != null ? { numberOfPreviousOwners: car.previousOwners } : {}),
    vehicleEngine: {
      "@type": "EngineSpecification",
      enginePower: [
        { "@type": "QuantitativeValue", value: car.kw, unitCode: "KWT" },
        { "@type": "QuantitativeValue", value: car.ps, unitText: "PS" },
      ],
    },
    ...(car.price != null
      ? {
          offers: {
            "@type": "Offer",
            url,
            price: car.price,
            priceCurrency: "EUR",
            itemCondition: "https://schema.org/UsedCondition",
            ...(car.confirmedAvailable
              ? { availability: "https://schema.org/InStock" }
              : {}),
            seller: dealerRef,
            areaServed: { "@type": "City", name: SITE.address.city },
          },
        }
      : {}),
  };
};

export const generateVehicleItemListSchema = (
  cars: VehicleDetail[],
  { path = "/fahrzeuge", name = `Aktueller Fahrzeugbestand von ${SITE.name}` }: { path?: string; name?: string } = {},
) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${SITE.url}${path}#vehicle-list`,
  name,
  url: `${SITE.url}${path}`,
  numberOfItems: cars.length,
  itemListElement: cars.map((car, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: `${SITE.url}${car.href}`,
    name: car.fullName,
  })),
});

export const generateVehicleCollectionPageSchema = () => ({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE.url}/fahrzeuge#webpage`,
  url: `${SITE.url}/fahrzeuge`,
  name: `Volvo-Jahreswagen und Gebrauchtwagen bei ${SITE.name} in Wuppertal`,
  description:
    "Aktueller Fahrzeugbestand mit Jahreswagen und Gebrauchtwagen, überwiegend Volvo, beim Autocenter Kaddoura in Wuppertal.",
  inLanguage: SITE.language,
  isPartOf: { "@id": websiteId },
  about: dealerRef,
  mainEntity: { "@id": `${SITE.url}/fahrzeuge#vehicle-list` },
});

export const generateServiceSchema = (pageUrl: string = SITE.url) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${pageUrl}#services`,
  name: `Leistungen von ${SITE.name}`,
  itemListElement: SERVICES.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      "@id": `${SITE.url}/leistungen#${service.slug}`,
      url: `${SITE.url}/leistungen#${service.slug}`,
      name: service.title,
      description: service.description,
      provider: dealerRef,
      areaServed: {
        "@type": "City",
        name: SITE.address.city,
      },
    },
  })),
});

export const generateAboutPageSchema = () => ({
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${SITE.url}/ueber-uns#webpage`,
  url: `${SITE.url}/ueber-uns`,
  name: `Über ${SITE.name}`,
  description: `${SITE.name} ist ein familiengeführter Gebrauchtwagenhändler in Wuppertal und besteht seit ${SITE.foundingYear}.`,
  inLanguage: SITE.language,
  isPartOf: { "@id": websiteId },
  mainEntity: dealerRef,
  dateModified: SITE.contentLastModified,
});

export const generateTeamSchema = () => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${SITE.url}/ueber-uns#team`,
  name: `Ansprechpartner bei ${SITE.name}`,
  itemListElement: TEAM.map((member, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Person",
      name: member.name,
      jobTitle: member.role,
      description: member.description,
      ...(member.image ? { image: `${SITE.url}${member.image}` } : {}),
      ...(member.phone ? { telephone: member.phone } : {}),
      ...(member.email ? { email: member.email } : {}),
      worksFor: dealerRef,
    },
  })),
});

export const generateArticleSchema = ({
  path,
  title,
  description,
  datePublished = SITE.contentLastModified,
  dateModified = datePublished,
  image,
}: {
  path: string;
  title: string;
  description: string;
  /** ISO-Datum; Standard ist der allgemeine Inhaltsstand der Website. */
  datePublished?: string;
  dateModified?: string;
  /** Pfad oder absolute URL des Artikelbilds. */
  image?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${SITE.url}${path}#article`,
  headline: title,
  description,
  url: `${SITE.url}${path}`,
  inLanguage: SITE.language,
  datePublished,
  dateModified,
  ...(image ? { image: image.startsWith("http") ? image : `${SITE.url}${image}` } : {}),
  author: dealerRef,
  publisher: dealerRef,
  // Als URL statt als @id-Verweis: Ein WebPage-Knoten existiert auf Artikelseiten nicht.
  mainEntityOfPage: `${SITE.url}${path}`,
});
