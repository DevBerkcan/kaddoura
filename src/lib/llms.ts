import { SITE, SERVICES, FAQS } from "@/lib/constants";
import { WISSEN_ARTICLES } from "@/lib/wissen";
import { MODEL_PAGES, modelPath } from "@/lib/models";
import { isModel } from "@/lib/inventory-stats";
import type { VehicleDetail } from "@/lib/cars";

/**
 * Profil für KI-Assistenten und Crawler (llmstxt.org).
 *
 * Enthält nur belegte Angaben aus `SITE`, den Leistungen, dem Ratgeber und dem
 * aktuellen Carcuro-Bestand. Bewertungszahlen, Besucherzahlen und
 * Zeitversprechen werden bewusst nicht aufgenommen, solange sie nicht belegt sind.
 */

const url = (path: string) => `${SITE.url}${path}`;

const euro = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const km = new Intl.NumberFormat("de-DE");

/** FAQ-Fragen mit Zeitversprechen, die noch nicht vom Inhaber belegt sind. */
const UNVERIFIED_FAQ = new Set(["Wie schnell erhalte ich mein Fahrzeug?"]);

function vehicleLine(car: VehicleDetail): string {
  const facts = [
    car.price ? euro.format(car.price) : "Preis auf Anfrage",
    `${km.format(car.mileage)} km`,
    car.firstRegistration ? `EZ ${car.firstRegistration}` : null,
    car.fuel,
    car.ps ? `${car.ps} PS` : null,
    car.confirmedAvailable ? null : "Status bitte anfragen",
  ].filter(Boolean);
  return `- [${car.fullName}](${url(car.href)}): ${facts.join(", ")}`;
}

function header(): string[] {
  const { address, hours } = SITE;
  return [
    `# ${SITE.name}`,
    "",
    `> ${SITE.brandRelation} Standort: ${address.street}, ${address.zip} ${address.city} (${address.district}, ${address.quarter}). Seit ${SITE.foundingYear}.`,
    "",
    `- Rechtlicher Name: ${SITE.legalName}`,
    `- Adresse: ${address.street}, ${address.zip} ${address.city}, ${address.country}`,
    `- Telefon: ${SITE.phone} · Festnetz: ${SITE.phoneLandline}`,
    `- E-Mail: ${SITE.email}`,
    `- WhatsApp: ${SITE.whatsapp}`,
    `- Öffnungszeiten: Mo–Fr ${hours.weekdays}, Sa ${hours.saturday}, So ${hours.sunday}`,
    `- Beratung auf: ${SITE.languages.join(", ")}`,
    `- Route: ${SITE.googleMapsUrl}`,
    `- Fahrzeugbörsen: mobile.de ${SITE.mobileDeUrl} · Kleinanzeigen ${SITE.kleinanzeigenUrl}`,
  ];
}

function pages(cars: VehicleDetail[]): string[] {
  const models = MODEL_PAGES.map((page) => ({
    page,
    count: cars.filter((car) => car.make.toLowerCase() === "volvo" && isModel(car, page.model)).length,
  })).filter(({ count }) => count > 0);
  return [
    "## Seiten",
    "",
    `- [Aktueller Fahrzeugbestand](${url("/fahrzeuge")}): alle verfügbaren Fahrzeuge mit Preis, Kilometerstand und Ausstattung`,
    ...models.map(({ page, count }) => `  - [${page.name} gebraucht in Wuppertal](${url(modelPath(page))}): ${count} Fahrzeuge mit Preisen und Eckdaten`),
    `- [Leistungen](${url("/leistungen")}): ${SERVICES.map((service) => service.title).join(", ")}`,
    `- [Über uns](${url("/ueber-uns")}): Familienunternehmen, Ansprechpartner`,
    `- [Kontakt und Anfahrt](${url("/kontakt")}): Standort, Öffnungszeiten, Route`,
    `- [Ratgeber](${url("/wissen")})`,
    ...WISSEN_ARTICLES.map((article) => `  - [${article.title}](${url(article.path)}): ${article.description}`),
  ];
}

function inventory(cars: VehicleDetail[]): string[] {
  if (!cars.length) {
    return ["## Aktueller Bestand", "", `Der Bestand ist gerade nicht abrufbar. Aktuelle Fahrzeuge: ${url("/fahrzeuge")}`];
  }
  return [
    "## Aktueller Bestand",
    "",
    `Stand: ${new Date().toISOString().slice(0, 10)}, ${cars.length} Fahrzeuge. Preise und Verfügbarkeit ändern sich; maßgeblich ist die jeweilige Fahrzeugseite.`,
    "",
    ...cars.map(vehicleLine),
  ];
}

export function buildLlmsTxt(cars: VehicleDetail[]): string {
  return [
    ...header(),
    "",
    ...pages(cars),
    "",
    ...inventory(cars),
    "",
    "## Optional",
    "",
    `- [Vollständiger Inhalt als Markdown](${url("/llms-full.txt")})`,
    `- [Impressum](${url("/impressum")})`,
    "",
  ].join("\n");
}

export function buildLlmsFullTxt(cars: VehicleDetail[]): string {
  const faq = FAQS.filter((item) => !UNVERIFIED_FAQ.has(item.question)).flatMap((item) => [
    `### ${item.question}`,
    "",
    item.answer,
    "",
  ]);

  const vehicles = cars.flatMap((car) => [
    `### ${car.fullName}`,
    "",
    `URL: ${url(car.href)}`,
    "",
    vehicleLine(car).replace(/^- \[[^\]]+\]\([^)]+\): /, "- "),
    ...[
      car.bodyType && `- Karosserie: ${car.bodyType}`,
      car.transmission && `- Getriebe: ${car.transmission}`,
      car.drive && `- Antrieb: ${car.drive}`,
      car.seats && `- Sitze: ${car.seats}`,
      car.color && `- Farbe: ${car.color}`,
      car.previousOwners !== null && `- Vorbesitzer: ${car.previousOwners}`,
      car.accidentFree !== null && `- Unfallfrei: ${car.accidentFree ? "ja" : "nein"}`,
      car.warranty && `- Garantie: ${car.warranty}`,
      car.equipment.length > 0 && `- Ausstattung (Auszug): ${car.equipment.slice(0, 12).join(", ")}`,
    ].filter(Boolean),
    "",
  ]);

  return [
    ...header(),
    "",
    "## Leistungen",
    "",
    ...SERVICES.filter((service) => service.slug !== "zulassungsdienst").map(
      (service) => `- **${service.title}:** ${service.description}`,
    ),
    "- **Zulassungsdienst:** Zulassung des gekauften Fahrzeugs über das Autohaus.",
    "",
    "## Häufige Fragen",
    "",
    ...faq,
    "## Ratgeber",
    "",
    ...WISSEN_ARTICLES.flatMap((article) => [`### ${article.title}`, "", `URL: ${url(article.path)}`, "", article.summary, ""]),
    "## Fahrzeuge im Detail",
    "",
    ...(vehicles.length ? vehicles : [`Der Bestand ist gerade nicht abrufbar: ${url("/fahrzeuge")}`, ""]),
  ]
    .join("\n")
    .replace(/\n{3,}/g, "\n\n");
}
