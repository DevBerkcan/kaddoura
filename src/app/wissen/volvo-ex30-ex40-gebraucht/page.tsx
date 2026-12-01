import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/constants";
import { ArticleLayout } from "@/components/wissen/article-layout";
import { findArticle } from "@/lib/wissen";
import { getCarsKeepingLastGood } from "@/lib/inventory-safe";
import { formatEuro, formatKm, formatMonth, formatRange, modelStats, todayGerman } from "@/lib/inventory-stats";

/** Bestandszahlen werden wie /fahrzeuge alle 5 Minuten aktualisiert. */
export const revalidate = 300;

const article = findArticle("/wissen/volvo-ex30-ex40-gebraucht");
const pageUrl = `${SITE.url}${article.path}`;

export const metadata: Metadata = {
  title: { absolute: `Volvo EX30 und EX40 gebraucht kaufen | ${SITE.name}` },
  description:
    "Volvo EX30 oder EX40 gebraucht? Unterschiede, früherer Name XC40 Recharge und Checkliste für gebrauchte Elektroautos: Batterie, Laden, Garantie.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: article.title,
    description: article.description,
    url: pageUrl,
    type: "article",
    publishedTime: `${article.datePublished}T00:00:00+01:00`,
    modifiedTime: `${article.dateModified}T00:00:00+01:00`,
    images: article.image ? [{ url: article.image, alt: "Volvo im Bestand des Autocenter Kaddoura" }] : undefined,
  },
};

const checklist: { title: string; text: string }[] = [
  {
    title: "Batteriezustand (State of Health)",
    text: "Lassen Sie den Gesundheitszustand der Hochvoltbatterie prüfen oder fragen Sie nach einem Batteriezertifikat. Es zeigt, wie viel der ursprünglichen Kapazität noch vorhanden ist – der wichtigste Wertfaktor eines gebrauchten Elektroautos.",
  },
  {
    title: "Batterievariante und Reichweite",
    text: "Beide Modelle gibt es mit unterschiedlichen Batterie- und Motorvarianten. Prüfen Sie anhand der Fahrzeugpapiere und des Angebots, welche Variante verbaut ist, und vergleichen Sie Fahrzeuge nur mit gleicher Variante.",
  },
  {
    title: "Laden an Wallbox und Schnellladesäule",
    text: "Testen Sie beim Händler das Laden mit Wechselstrom und, wenn möglich, an einer Schnellladesäule. Der Ladevorgang sollte ohne Fehlermeldung starten und im Fahrzeug korrekt angezeigt werden.",
  },
  {
    title: "Ladekabel und Zubehör",
    text: "Klären Sie, welche Ladekabel zum Lieferumfang gehören (zum Beispiel Typ-2-Kabel für Wallbox und öffentliche Ladesäulen) und ob sie unbeschädigt sind.",
  },
  {
    title: "Garantie auf Fahrzeug und Hochvoltbatterie",
    text: "Prüfen Sie, bis wann Herstellergarantie und Batteriegarantie ab Erstzulassung laufen und welche Bedingungen gelten. Für die Batteriegarantie ist ein lückenloser Servicenachweis wichtig.",
  },
  {
    title: "Software und Rückrufe",
    text: "Elektroautos erhalten regelmäßig Software-Updates. Fragen Sie nach dem Softwarestand und ob Rückrufe erledigt sind; offene Rückrufe klärt der Hersteller über die Fahrzeug-Identifizierungsnummer (FIN).",
  },
];

const sources = [
  { label: "electrive: Volvo benennt XC40 Recharge und C40 Recharge um (Februar 2024)", href: "https://www.electrive.net/2024/02/20/volvo-benennt-xc40-recharge-und-c40-recharge-um/" },
  { label: "ADAC: Test Volvo EX30", href: "https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/volvo/volvo-ex-30/" },
  { label: "ADAC: Elektroautos gebraucht kaufen", href: "https://www.adac.de/rund-ums-fahrzeug/elektromobilitaet/kaufen/elektroautos-gebraucht-kaufen/" },
  { label: "Volvo Cars: Hochvoltbatterie-Garantie für Gebrauchtwagen", href: "https://www.volvocars.com/de/news/volvo-gebrauchtwagen-hochvoltbatterie-garantie/" },
];

export default async function VolvoEx30Ex40Page() {
  const cars = await getCarsKeepingLastGood();
  const ex30 = modelStats(cars, "EX30");
  const ex40 = modelStats(cars, "EX40");
  const inStock = [ex30, ex40].filter((stats) => stats.count > 0);

  const faqs = [
    {
      question: "Ist der Volvo EX40 dasselbe wie der XC40 Recharge?",
      answer:
        "Ja. Volvo hat den vollelektrischen XC40 Recharge im Februar 2024 in EX40 umbenannt. Ältere Fahrzeuge und Inserate tragen noch den Namen XC40 Recharge. Für die Suche nach gebrauchten Fahrzeugen lohnt es sich, beide Bezeichnungen zu verwenden.",
    },
    {
      question: "Was ist der Unterschied zwischen Volvo EX30 und EX40?",
      answer:
        "Der EX30 ist das kleinere, kompaktere Elektro-SUV und setzt bei der Bedienung stark auf den zentralen Bildschirm. Der EX40 ist größer, bietet mehr Platz im Innenraum und Kofferraum und basiert auf dem XC40. Welches Modell passt, hängt vor allem von Platzbedarf und Budget ab.",
    },
    {
      question: "Worauf sollte ich bei einem gebrauchten Volvo-Elektroauto besonders achten?",
      answer:
        "Am wichtigsten sind der Zustand der Hochvoltbatterie (State of Health), die verbaute Batterie- und Motorvariante, ein funktionierender Ladevorgang, die Restlaufzeit von Fahrzeug- und Batteriegarantie sowie ein lückenloser Servicenachweis.",
    },
  ];

  return (
    <ArticleLayout
      article={article}
      heading="Volvo EX30 und EX40 gebraucht kaufen: Unterschiede und Checkliste"
      faqs={faqs}
      sources={sources}
      intro={
        <p>
          Der Volvo EX30 ist das kompakte Elektro-SUV von Volvo, der EX40 das größere – er hieß bis Februar 2024 XC40 Recharge. Beim Kauf eines
          gebrauchten Modells zählen vor allem der Zustand der Hochvoltbatterie, die verbaute Batterievariante, ein funktionierender Ladevorgang und
          die Restlaufzeit der Garantien. Die Checkliste unten fasst die wichtigsten Punkte zusammen.
        </p>
      }
    >
      <section aria-labelledby="unterschiede" className="py-12 border-t border-[var(--border)]">
        <h2 id="unterschiede" className="font-display text-3xl font-extrabold text-brand-tertiary">EX30 und EX40 im Überblick</h2>
        <div className="mt-7 space-y-7">
          <div>
            <h3 className="font-display text-xl font-bold">Volvo EX30</h3>
            <p className="mt-2 leading-relaxed text-[var(--text-body)]">
              Kompaktes Elektro-SUV, das vor allem in der Stadt und für Pendler interessant ist. Fast alle Funktionen werden über den zentralen
              Bildschirm bedient – der ADAC hat die Bedienung im Test kritisiert. Probieren Sie deshalb bei der Probefahrt die Funktionen aus, die Sie
              täglich nutzen.
            </p>
          </div>
          <div>
            <h3 className="font-display text-xl font-bold">Volvo EX40 (früher XC40 Recharge)</h3>
            <p className="mt-2 leading-relaxed text-[var(--text-body)]">
              Das größere Modell basiert auf dem XC40 und bietet mehr Platz für Familie und Gepäck. Weil das Fahrzeug bis Februar 2024 XC40 Recharge
              hieß, finden Sie ältere Gebrauchte unter diesem Namen.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="checkliste" className="py-12 border-t border-[var(--border)]">
        <h2 id="checkliste" className="font-display text-3xl font-extrabold text-brand-tertiary">Checkliste für gebrauchte Volvo-Elektroautos</h2>
        <ol className="mt-7 space-y-6">
          {checklist.map((item, index) => (
            <li key={item.title} className="grid grid-cols-[2.25rem_1fr] gap-3">
              <span className="font-display text-lg font-bold text-brand-primary tabular-nums">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-display text-xl font-bold">{item.title}</h3>
                <p className="mt-1 leading-relaxed text-[var(--text-body)]">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-8 leading-relaxed text-[var(--text-body)]">
          Sie schwanken zwischen Elektroauto und Plug-in-Hybrid? Unser{" "}
          <Link href="/wissen/volvo-plug-in-hybrid-gebraucht" className="text-brand-primary underline">Ratgeber zum gebrauchten Volvo Plug-in-Hybrid</Link>{" "}
          erklärt, worauf es dort ankommt.
        </p>
      </section>

      <section aria-labelledby="bestand" className="py-12 border-t border-[var(--border)]">
        <h2 id="bestand" className="font-display text-3xl font-extrabold text-brand-tertiary">EX30 und EX40 im aktuellen Bestand</h2>
        {inStock.length > 0 ? (
          <>
            <p className="mt-4 text-sm text-brand-neutral">Stand: {todayGerman()}. Maßgeblich sind die Angaben im jeweiligen Fahrzeugangebot.</p>
            <ul className="mt-6 space-y-6">
              {inStock.map((stats) => (
                <li key={stats.model}>
                  <h3 className="font-display text-xl font-bold">
                    Volvo {stats.model}: {stats.count} {stats.count === 1 ? "Fahrzeug" : "Fahrzeuge"}, {formatRange(stats.priceMin, stats.priceMax, formatEuro)}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {stats.cars.map((car) => (
                      <li key={car.id}>
                        <Link href={car.href} className="text-brand-primary underline underline-offset-2 break-words">{car.fullName}</Link>
                        <span className="text-sm text-brand-neutral"> · {car.price ? formatEuro(car.price) : "Preis auf Anfrage"}, {formatKm(car.mileage)}, EZ {formatMonth(car.firstRegistration)}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            {ex30.count === 0 && (
              <p className="mt-6 leading-relaxed text-[var(--text-body)]">Ein EX30 ist gerade nicht im Bestand. Fragen Sie gern nach kommenden Fahrzeugen.</p>
            )}
          </>
        ) : (
          <p className="mt-4 leading-relaxed text-[var(--text-body)]">
            Aktuell ist kein EX30 oder EX40 online gelistet. Fragen Sie gern nach kommenden Fahrzeugen oder sehen Sie sich den{" "}
            <Link href="/fahrzeuge" className="text-brand-primary underline">gesamten Bestand</Link> an.
          </p>
        )}
      </section>
    </ArticleLayout>
  );
}
