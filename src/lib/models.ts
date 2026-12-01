/**
 * Modellseiten unter /fahrzeuge/<slug>. Nur Modelle mit regelmäßigem Bestand.
 * Texte enthalten nur allgemein belegbare Modellmerkmale; Zahlen (Anzahl,
 * Preise, Sitze, Motorisierungen) werden live aus dem Bestand berechnet.
 */
export type ModelPage = {
  slug: string;
  /** Carcuro-Modellbezeichnung, z. B. "XC60". */
  model: string;
  name: string;
  /** Kurzbeschreibung des Modells (ohne Zahlen aus dem Bestand). */
  about: string;
  /** Passende Ratgeber unter /wissen. */
  articles: string[];
};

export const MODEL_PAGES: ModelPage[] = [
  {
    slug: "volvo-xc60",
    model: "XC60",
    name: "Volvo XC60",
    about:
      "Der Volvo XC60 ist ein Mittelklasse-SUV mit fünf Sitzplätzen. Er ist kompakter als der XC90 und eignet sich für Familien und Pendler, die ein komfortables SUV mit guter Übersicht suchen, aber keine dritte Sitzreihe brauchen.",
    articles: ["/wissen/volvo-xc60-oder-xc90", "/wissen/volvo-plug-in-hybrid-gebraucht"],
  },
  {
    slug: "volvo-xc90",
    model: "XC90",
    name: "Volvo XC90",
    about:
      "Der Volvo XC90 ist das große SUV von Volvo und bietet mit der dritten Sitzreihe Platz für bis zu sieben Personen. Er richtet sich an Familien und alle, die regelmäßig viele Personen oder viel Gepäck transportieren.",
    articles: ["/wissen/volvo-xc60-oder-xc90", "/wissen/volvo-plug-in-hybrid-gebraucht"],
  },
];

export function findModelPage(slug: string): ModelPage {
  const page = MODEL_PAGES.find((entry) => entry.slug === slug);
  if (!page) throw new Error(`Modellseite nicht in MODEL_PAGES eingetragen: ${slug}`);
  return page;
}

export const modelPath = (page: ModelPage) => `/fahrzeuge/${page.slug}`;
