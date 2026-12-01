import type { MetadataRoute } from "next";
import { SEO_IMAGES, SITE } from "@/lib/constants";
import { WISSEN_ARTICLES } from "@/lib/wissen";
import { MODEL_PAGES, modelPath } from "@/lib/models";
import { isModel } from "@/lib/inventory-stats";
import { getCars } from "@/lib/cars";

/**
 * Bei jedem Abruf neu erzeugen. Mit ISR (`revalidate`) lieferte Vercel die
 * Sitemap über eine Woche lang aus dem Cache aus (age > 7 Tage, 25 von 48
 * Fahrzeugen fehlten, 9 URLs lieferten 404). Suchmaschinen rufen die Sitemap
 * selten ab, die Last auf die Carcuro-API bleibt daher gering.
 */
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE.url;
  const lastModified = new Date(SITE.contentLastModified);
  const { cars } = await getCars();

  const pages: MetadataRoute.Sitemap = [
    {
      url: base,
      lastModified,
      images: [SEO_IMAGES.hero, SEO_IMAGES.dealership, ...SEO_IMAGES.gallery].map((path) => `${base}${path}`),
    },
    // Bestandsseite: ändert sich mit dem Bestand, daher ohne festes Datum.
    { url: `${base}/fahrzeuge` },
    {
      url: `${base}/kontakt`,
      lastModified,
      images: [`${base}${SEO_IMAGES.dealership}`],
    },
    {
      url: `${base}/ueber-uns`,
      lastModified,
      images: [SEO_IMAGES.dealership, SEO_IMAGES.rami, SEO_IMAGES.ahmad].map((path) => `${base}${path}`),
    },
    { url: `${base}/leistungen`, lastModified },
    { url: `${base}/wissen`, lastModified },
    ...WISSEN_ARTICLES.map((article) => ({
      url: `${base}${article.path}`,
      lastModified: new Date(article.dateModified),
      ...(article.image ? { images: [`${base}${article.image}`] } : {}),
    })),
  ];

  // Nur aktuell gelistete Fahrzeuge. Verkaufte Fahrzeuge verschwinden
  // automatisch aus der Sitemap und liefern 404. Carcuro stellt kein
  // Änderungsdatum bereit, daher wird kein lastModified erfunden.
  const vehicles: MetadataRoute.Sitemap = cars.map((car) => ({
    url: `${base}${car.href}`,
    images: car.images.slice(0, 5),
  }));

  // Modellseiten nur mit Bestand (sonst noindex).
  const models: MetadataRoute.Sitemap = MODEL_PAGES.filter((page) =>
    cars.some((car) => car.make.toLowerCase() === "volvo" && isModel(car, page.model)),
  ).map((page) => ({ url: `${base}${modelPath(page)}` }));

  return [...pages, ...models, ...vehicles];
}
