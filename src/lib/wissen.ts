import { SEO_IMAGES, SITE } from "@/lib/constants";

/**
 * Ratgeber-Artikel unter /wissen. Zentrale Liste für Übersicht, Sitemap und llms.txt.
 * `summary` ist eine zitierfähige Kurzantwort (2–4 Sätze) für KI-Assistenten.
 */
export type WissenArticle = {
  path: string;
  title: string;
  /** Kurzer Teaser für Übersicht und llms.txt. */
  description: string;
  summary: string;
  category: string;
  image?: string;
  /** ISO-Datum. */
  datePublished: string;
  dateModified: string;
};

export const WISSEN_ARTICLES: WissenArticle[] = [
  {
    path: "/wissen/volvo-xc60-oder-xc90",
    title: "Volvo XC60 oder XC90 gebraucht: Welches SUV passt?",
    description: "Unterschiede bei Sitzen, Antrieben und Preisen – mit Vergleich aus dem aktuellen Bestand.",
    summary:
      "Der Volvo XC90 ist das größere SUV und im Bestand des Autocenter Kaddoura als Siebensitzer verfügbar, der XC60 ist kompakter und hat fünf Sitze. Wer regelmäßig mehr als fünf Personen mitnimmt, wählt den XC90; wer ein handlicheres SUV sucht, den XC60. Preise, Laufleistungen und Antriebe des aktuellen Bestands stehen auf der Seite im direkten Vergleich.",
    category: "Modellvergleich",
    image: SEO_IMAGES.hero,
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
  {
    path: "/wissen/volvo-plug-in-hybrid-gebraucht",
    title: "Volvo Plug-in-Hybrid gebraucht kaufen: Worauf achten?",
    description: "Checkliste für gebrauchte T6- und T8-Plug-in-Hybride: Laden, Batterie, Garantie, Rückrufe.",
    summary:
      "Bei einem gebrauchten Volvo Plug-in-Hybrid sollten Käufer neben den üblichen Punkten das Ladekabel, den Ladevorgang, die elektrische Reichweite, den Batteriezustand und die Restlaufzeit von Herstellergarantie und Batteriegarantie prüfen. Der ADAC empfiehlt einen Batterietest (State of Health) vor dem Kauf. Ein lückenloses Serviceheft ist wichtig, damit Garantieansprüche erhalten bleiben.",
    category: "Kaufberatung",
    image: SEO_IMAGES.hero,
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
  {
    path: "/wissen/volvo-ex30-ex40-gebraucht",
    title: "Volvo EX30 und EX40 gebraucht kaufen: Unterschiede und Checkliste",
    description: "EX30 oder EX40 (früher XC40 Recharge)? Unterschiede und worauf es bei gebrauchten Elektroautos ankommt.",
    summary:
      "Der Volvo EX30 ist das kompakte Elektro-SUV von Volvo, der EX40 das größere; der EX40 hieß bis Februar 2024 XC40 Recharge. Beim Kauf eines gebrauchten Modells zählen vor allem der Zustand der Hochvoltbatterie (State of Health), die verbaute Batterievariante, ein funktionierender Ladevorgang und die Restlaufzeit von Fahrzeug- und Batteriegarantie.",
    category: "Kaufberatung",
    image: SEO_IMAGES.hero,
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
  {
    path: "/wissen/gebrauchtwagenkauf",
    title: "Gebrauchtwagen oder Jahreswagen: Unterschiede und Kaufcheck",
    description: "Definitionen, Vergleich, Prüfpunkte, Probefahrt und Kaufablauf verständlich erklärt.",
    summary:
      "Ein Jahreswagen ist eine besondere Form des Gebrauchtwagens: ein junges Fahrzeug, bei dem Herstellung, Erstzulassung und Vornutzung konkret geprüft werden sollten. Für die Kaufentscheidung zählen Erstzulassung, Laufleistung, dokumentierter Zustand, Ausstattung und Gesamtpreis des einzelnen Fahrzeugs. Vor dem Kauf sollten Unterlagen, Wartungshistorie und alle Zusagen im Kaufvertrag geprüft werden.",
    category: "Kaufentscheidung",
    image: SEO_IMAGES.hero,
    datePublished: "2026-09-03",
    dateModified: SITE.contentLastModified,
  },
];

export function findArticle(path: string): WissenArticle {
  const article = WISSEN_ARTICLES.find((entry) => entry.path === path);
  if (!article) throw new Error(`Ratgeber nicht in WISSEN_ARTICLES eingetragen: ${path}`);
  return article;
}

/** "2026-12-01" → "1. Dezember 2026" */
export function formatGermanDate(iso: string): string {
  return new Intl.DateTimeFormat("de-DE", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Berlin" }).format(
    new Date(`${iso}T12:00:00Z`),
  );
}
