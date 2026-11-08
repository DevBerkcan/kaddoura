import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";
import { getCars } from "@/lib/cars";

/** Sitemap wird wie der Bestand höchstens alle 5 Minuten neu erzeugt. */
export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE.url;
  const lastModified = new Date(SITE.contentLastModified);
  const { cars } = await getCars();

  const pages: MetadataRoute.Sitemap = [
    {
      url: base,
      lastModified,
      images: [
        `${base}/1767029764837-hero-no-logo.png`,
        `${base}/ueber-uns.jpg`,
        `${base}/gallery-IMG_3230.jpg`,
        `${base}/gallery-IMG_3232.jpg`,
        `${base}/gallery-IMG_3234.jpg`,
        `${base}/gallery-IMG_4157.jpg`,
        `${base}/gallery-IMG_4160.jpg`,
      ],
    },
    // Bestandsseite: ändert sich mit dem Bestand, daher ohne festes Datum.
    { url: `${base}/fahrzeuge` },
    {
      url: `${base}/kontakt`,
      lastModified,
      images: [`${base}/ueber-uns.jpg`],
    },
    {
      url: `${base}/ueber-uns`,
      lastModified,
      images: [`${base}/ueber-uns.jpg`, `${base}/chef.png`, `${base}/chefbaba.png`],
    },
    { url: `${base}/leistungen`, lastModified },
    { url: `${base}/wissen`, lastModified },
    {
      url: `${base}/wissen/gebrauchtwagenkauf`,
      lastModified,
      images: [`${base}/1767029764837-hero-no-logo.png`],
    },
  ];

  // Nur aktuell gelistete Fahrzeuge. Verkaufte Fahrzeuge verschwinden
  // automatisch aus der Sitemap und liefern 404. Carcuro stellt kein
  // Änderungsdatum bereit, daher wird kein lastModified erfunden.
  const vehicles: MetadataRoute.Sitemap = cars.map((car) => ({
    url: `${base}${car.href}`,
    images: car.images.slice(0, 5),
  }));

  return [...pages, ...vehicles];
}
