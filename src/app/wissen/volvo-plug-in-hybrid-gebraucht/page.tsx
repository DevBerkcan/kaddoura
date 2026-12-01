import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/constants";
import { ArticleLayout } from "@/components/wissen/article-layout";
import { findArticle } from "@/lib/wissen";
import { getCarsKeepingLastGood } from "@/lib/inventory-safe";
import { formatEuro, formatRange, todayGerman } from "@/lib/inventory-stats";

/** Bestandszahlen werden wie /fahrzeuge alle 5 Minuten aktualisiert. */
export const revalidate = 300;

const article = findArticle("/wissen/volvo-plug-in-hybrid-gebraucht");
const pageUrl = `${SITE.url}${article.path}`;

export const metadata: Metadata = {
  title: { absolute: `Volvo Plug-in-Hybrid gebraucht kaufen | ${SITE.name}` },
  description:
    "Gebrauchten Volvo Plug-in-Hybrid (T6, T8) kaufen: Checkliste zu Ladekabel, Batteriezustand, Garantie, Serviceheft und Rückrufen – mit aktuellem Bestand.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: article.title,
    description: article.description,
    url: pageUrl,
    type: "article",
    publishedTime: `${article.datePublished}T00:00:00+01:00`,
    modifiedTime: `${article.dateModified}T00:00:00+01:00`,
    images: article.image ? [{ url: article.image, alt: "Volvo Plug-in-Hybrid im Bestand des Autocenter Kaddoura" }] : undefined,
  },
};

const checklist: { title: string; text: string }[] = [
  {
    title: "Ladekabel und Ladeanschluss",
    text: "Prüfen Sie, welche Ladekabel zum Fahrzeug gehören (zum Beispiel Typ-2-Kabel für Wallbox und Ladesäule), ob sie unbeschädigt sind und ob die Ladeklappe sauber schließt.",
  },
  {
    title: "Ladevorgang testen",
    text: "Lassen Sie das Fahrzeug während der Besichtigung kurz laden. Das Fahrzeug sollte den Ladevorgang anzeigen und ohne Fehlermeldung starten.",
  },
  {
    title: "Elektrische Reichweite",
    text: "Lesen Sie bei voll geladener Batterie die angezeigte elektrische Reichweite im Bordcomputer ab. Sie hängt stark von Temperatur und Fahrweise ab – vergleichen Sie daher Fahrzeuge unter ähnlichen Bedingungen.",
  },
  {
    title: "Batteriezustand (State of Health)",
    text: "Der ADAC empfiehlt, vor dem Kauf eines gebrauchten Plug-in-Hybrids den Gesundheitszustand der Batterie prüfen zu lassen. Ein Batteriezertifikat zeigt, wie viel der ursprünglichen Kapazität noch vorhanden ist.",
  },
  {
    title: "Serviceheft und Wartungsnachweise",
    text: "Ein lückenloser Servicenachweis ist wichtig, damit Garantieansprüche – auch für die Hochvoltbatterie – erhalten bleiben. Lassen Sie sich Rechnungen und digitale Serviceeinträge zeigen.",
  },
  {
    title: "Herstellergarantie und Batteriegarantie",
    text: "Klären Sie, bis wann die Herstellergarantie und die Garantie auf die Hochvoltbatterie laufen und unter welchen Bedingungen. Volvo bietet für gebrauchte elektrifizierte Fahrzeuge zusätzlich eine erweiterte Batteriegarantie an; Voraussetzungen, Preise und Bezugswege nennt Volvo.",
  },
  {
    title: "Rückrufe und Software",
    text: "Fragen Sie nach, ob Rückrufe und Software-Updates erledigt sind. Offene Rückrufe lassen sich beim Hersteller über die Fahrzeug-Identifizierungsnummer (FIN) klären.",
  },
  {
    title: "Bremsen",
    text: "Weil Plug-in-Hybride beim Bremsen viel Energie zurückgewinnen, werden die mechanischen Bremsen seltener genutzt. Achten Sie bei der Probefahrt auf gleichmäßiges Bremsverhalten und lassen Sie sich den Zustand der Bremsscheiben zeigen.",
  },
];

const faqs = [
  {
    question: "Was ist ein Plug-in-Hybrid?",
    answer:
      "Ein Plug-in-Hybrid kombiniert einen Verbrennungsmotor mit einem Elektromotor und einer Batterie, die sich an der Steckdose, Wallbox oder Ladesäule aufladen lässt. Kurze Strecken sind rein elektrisch möglich, für längere Fahrten springt der Verbrennungsmotor ein.",
  },
  {
    question: "Lohnt sich ein gebrauchter Plug-in-Hybrid?",
    answer:
      "Vor allem dann, wenn Sie regelmäßig zu Hause oder am Arbeitsplatz laden und viele kurze Strecken fahren. Wer selten lädt, fährt überwiegend mit dem Verbrennungsmotor und trägt das Zusatzgewicht der Batterie mit.",
  },
  {
    question: "Wie lange hält die Batterie eines Plug-in-Hybrids?",
    answer:
      "Nach einer Auswertung des ADAC altern die Batterien von Plug-in-Hybriden je nach Hersteller und Nutzung unterschiedlich, bei den meisten Modellen jedoch moderat. Ein Batterietest vor dem Kauf zeigt den Zustand des konkreten Fahrzeugs.",
  },
];

const sources = [
  { label: "ADAC: Wie lange hält der Akku eines Plug-in-Hybrids?", href: "https://www.adac.de/rund-ums-fahrzeug/elektromobilitaet/elektroauto/plug-in-hybrid-akku-alterung/" },
  { label: "ADAC: Elektroautos gebraucht kaufen", href: "https://www.adac.de/rund-ums-fahrzeug/elektromobilitaet/kaufen/elektroautos-gebraucht-kaufen/" },
  { label: "Volvo Cars: Hochvoltbatterie-Garantie für Gebrauchtwagen", href: "https://www.volvocars.com/de/news/volvo-gebrauchtwagen-hochvoltbatterie-garantie/" },
  { label: "ADAC: Kfz-Rückrufe – was man beachten muss", href: "https://www.adac.de/rund-ums-fahrzeug/reparatur-pflege-wartung/reparatur-rueckruf/kfz-rueckrufe-aktuelle-zahlen/" },
];

export default async function VolvoPluginHybridPage() {
  const cars = await getCarsKeepingLastGood();
  const hybrids = cars.filter((car) => car.isPluginHybrid && car.make.toLowerCase() === "volvo");
  const byModel = Object.entries(
    hybrids.reduce<Record<string, typeof hybrids>>((groups, car) => {
      (groups[car.model] ??= []).push(car);
      return groups;
    }, {}),
  ).sort((a, b) => b[1].length - a[1].length);

  return (
    <ArticleLayout
      article={article}
      heading="Volvo Plug-in-Hybrid gebraucht kaufen: Worauf sollten Sie achten?"
      faqs={faqs}
      sources={sources}
      intro={
        <p>
          Bei einem gebrauchten Volvo Plug-in-Hybrid – erkennbar an Bezeichnungen wie T6 oder T8 bei aktuellen Modellen – gelten die üblichen
          Prüfpunkte für Gebrauchtwagen. Zusätzlich sollten Sie Ladekabel und Ladevorgang, die elektrische Reichweite, den Batteriezustand und die
          Restlaufzeit von Herstellergarantie und Batteriegarantie prüfen. Die folgende Checkliste fasst zusammen, worauf es ankommt.
        </p>
      }
    >
      <section aria-labelledby="checkliste" className="py-12 border-t border-[var(--border)]">
        <h2 id="checkliste" className="font-display text-3xl font-extrabold text-brand-tertiary">Checkliste für die Besichtigung</h2>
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
      </section>

      <section aria-labelledby="fuer-wen" className="py-12 border-t border-[var(--border)]">
        <h2 id="fuer-wen" className="font-display text-3xl font-extrabold text-brand-tertiary">Für wen sich ein Plug-in-Hybrid eignet</h2>
        <ul className="mt-6 grid sm:grid-cols-2 gap-3">
          {[
            "Sie können zu Hause oder am Arbeitsplatz laden.",
            "Ein Großteil Ihrer Fahrten sind kurze Strecken.",
            "Sie fahren gelegentlich lange Strecken ohne Ladeplanung.",
            "Sie möchten Allrad und viel Leistung, etwa beim XC60 oder XC90 T8.",
          ].map((item) => (
            <li key={item} className="rounded-lg bg-brand-secondary p-4 text-sm leading-relaxed">{item}</li>
          ))}
        </ul>
        <p className="mt-6 leading-relaxed text-[var(--text-body)]">
          Ob XC60 oder XC90 besser passt, vergleicht unser <Link href="/wissen/volvo-xc60-oder-xc90" className="text-brand-primary underline">Ratgeber Volvo XC60 oder XC90</Link>.
        </p>
      </section>

      <section aria-labelledby="bestand" className="py-12 border-t border-[var(--border)]">
        <h2 id="bestand" className="font-display text-3xl font-extrabold text-brand-tertiary">Volvo Plug-in-Hybride im aktuellen Bestand</h2>
        {hybrids.length > 0 ? (
          <>
            <p className="mt-4 leading-relaxed text-[var(--text-body)]">
              Stand {todayGerman()}: {hybrids.length} Volvo Plug-in-Hybride im Bestand des {SITE.name} in Wuppertal.
            </p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[480px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[var(--border)]">
                    <th className="p-4">Modell</th>
                    <th className="p-4">Anzahl</th>
                    <th className="p-4">Preisspanne</th>
                  </tr>
                </thead>
                <tbody>
                  {byModel.map(([model, list]) => {
                    const prices = list.map((car) => car.price).filter((price): price is number => typeof price === "number" && price > 0);
                    return (
                      <tr key={model} className="border-b border-[var(--border)]">
                        <th className="p-4 font-semibold">Volvo {model}</th>
                        <td className="p-4 tabular-nums">{list.length}</td>
                        <td className="p-4 tabular-nums">{formatRange(prices.length ? Math.min(...prices) : null, prices.length ? Math.max(...prices) : null, formatEuro)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <p className="mt-4 leading-relaxed text-[var(--text-body)]">Den aktuellen Bestand finden Sie in der Fahrzeugübersicht.</p>
        )}
        <Link href="/fahrzeuge" className="inline-block mt-8 text-sm font-bold text-brand-primary">Alle Fahrzeuge ansehen →</Link>
      </section>
    </ArticleLayout>
  );
}
