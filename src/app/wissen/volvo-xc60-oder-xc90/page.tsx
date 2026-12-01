import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/constants";
import { ArticleLayout } from "@/components/wissen/article-layout";
import { findArticle } from "@/lib/wissen";
import { getCarsKeepingLastGood } from "@/lib/inventory-safe";
import { formatEuro, formatKm, formatMonth, formatRange, modelStats, todayGerman, type ModelStats } from "@/lib/inventory-stats";
import type { VehicleDetail } from "@/lib/cars";

/** Vergleichsdaten kommen aus dem Bestand und werden wie /fahrzeuge alle 5 Minuten aktualisiert. */
export const revalidate = 300;

const article = findArticle("/wissen/volvo-xc60-oder-xc90");
const pageUrl = `${SITE.url}${article.path}`;

export const metadata: Metadata = {
  title: { absolute: `Volvo XC60 oder XC90 gebraucht? Vergleich | ${SITE.name}` },
  description:
    "Volvo XC60 oder XC90 gebraucht kaufen? Sitze, Antriebe und Preise im Vergleich – mit aktuellen Fahrzeugen aus dem Bestand in Wuppertal.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: article.title,
    description: article.description,
    url: pageUrl,
    type: "article",
    publishedTime: `${article.datePublished}T00:00:00+01:00`,
    modifiedTime: `${article.dateModified}T00:00:00+01:00`,
    images: article.image ? [{ url: article.image, alt: "Volvo XC90 im Bestand des Autocenter Kaddoura" }] : undefined,
  },
};

const seatsText = (stats: ModelStats) => (stats.seats.length ? stats.seats.join(" oder ") : "–");

function VehicleList({ cars }: { cars: VehicleDetail[] }) {
  const sorted = [...cars].sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity)).slice(0, 6);
  return (
    <ul className="mt-5 space-y-2">
      {sorted.map((car) => (
        <li key={car.id}>
          <Link href={car.href} className="text-brand-primary underline underline-offset-2 break-words">
            {car.fullName}
          </Link>
          <span className="text-sm text-brand-neutral"> · {car.price ? formatEuro(car.price) : "Preis auf Anfrage"}, {formatKm(car.mileage)}, EZ {formatMonth(car.firstRegistration)}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function VolvoXc60OderXc90Page() {
  const cars = await getCarsKeepingLastGood();
  const xc60 = modelStats(cars, "XC60");
  const xc90 = modelStats(cars, "XC90");
  const hasData = xc60.count > 0 && xc90.count > 0;

  const rows: { label: string; xc60: string; xc90: string }[] = [
    { label: "Fahrzeuge im Bestand", xc60: String(xc60.count), xc90: String(xc90.count) },
    { label: "Preisspanne", xc60: formatRange(xc60.priceMin, xc60.priceMax, formatEuro), xc90: formatRange(xc90.priceMin, xc90.priceMax, formatEuro) },
    { label: "Laufleistung", xc60: formatRange(xc60.mileageMin, xc60.mileageMax, formatKm), xc90: formatRange(xc90.mileageMin, xc90.mileageMax, formatKm) },
    {
      label: "Erstzulassung",
      xc60: `${formatMonth(xc60.registrationMin)} – ${formatMonth(xc60.registrationMax)}`,
      xc90: `${formatMonth(xc90.registrationMin)} – ${formatMonth(xc90.registrationMax)}`,
    },
    { label: "Sitzplätze", xc60: seatsText(xc60), xc90: seatsText(xc90) },
    { label: "Motorisierungen", xc60: xc60.engines.join(", ") || "–", xc90: xc90.engines.join(", ") || "–" },
    { label: "davon Plug-in-Hybrid", xc60: String(xc60.pluginHybrids), xc90: String(xc90.pluginHybrids) },
    { label: "davon Allrad", xc60: String(xc60.allWheelDrive), xc90: String(xc90.allWheelDrive) },
  ];

  const faqs = [
    {
      question: "Wie viele Sitze haben Volvo XC60 und XC90?",
      answer: hasData
        ? `Im aktuellen Bestand des ${SITE.name} haben alle XC90 ${seatsText(xc90)} Sitzplätze und alle XC60 ${seatsText(xc60)}. Die Sitzzahl steht bei jedem Fahrzeug in den Fahrzeugdaten.`
        : "Der XC90 ist das größere Modell und als Siebensitzer erhältlich, der XC60 hat fünf Sitze. Maßgeblich ist die Angabe beim jeweiligen Fahrzeug.",
    },
    {
      question: "Was bedeuten T6, T8, B5 und D4 bei Volvo?",
      answer:
        "Die Kürzel bezeichnen die Motorisierung. Bei den aktuellen XC60 und XC90 im Bestand stehen T6 und T8 für Plug-in-Hybride mit Benzin- und Elektromotor, B5 für einen Benziner mit Mild-Hybrid-Unterstützung und D4 für einen Diesel. Maßgeblich sind immer Kraftstoffart und Leistung in den Fahrzeugdaten.",
    },
    {
      question: "Kann ich XC60 und XC90 direkt hintereinander Probe fahren?",
      answer: `Ja. Am Standort ${SITE.address.street} in Wuppertal stehen beide Modelle im Bestand. Vereinbaren Sie telefonisch unter ${SITE.phone} oder per WhatsApp einen Termin und nennen Sie die Fahrzeugnummern.`,
    },
  ];

  return (
    <ArticleLayout
      article={article}
      heading="Volvo XC60 oder XC90 gebraucht: Welches SUV passt zu Ihnen?"
      faqs={faqs}
      intro={
        <p>
          Der Volvo XC90 ist das größere SUV mit bis zu sieben Sitzplätzen
          {hasData ? <> – im Bestand des {SITE.name} mit {seatsText(xc90)} Sitzplätzen</> : null}; der XC60 ist kompakter und hat fünf Sitze. Wer regelmäßig mehr als fünf Personen mitnimmt oder viel Platz braucht, schaut beim XC90. Wer ein
          handlicheres SUV für Stadt und Alltag sucht, beim XC60. Unten finden Sie beide Modelle im direkten Vergleich mit Daten aus unserem
          aktuellen Bestand.
        </p>
      }
    >
      <section aria-labelledby="vergleich" className="py-12 border-t border-[var(--border)]">
        <h2 id="vergleich" className="font-display text-3xl font-extrabold text-brand-tertiary">XC60 und XC90 im Bestandsvergleich</h2>
        {hasData ? (
          <>
            <p className="mt-4 text-sm text-brand-neutral">Stand: {todayGerman()}. Daten aus dem aktuellen Fahrzeugbestand; maßgeblich sind die Angaben im jeweiligen Fahrzeugangebot.</p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-[var(--border)]">
                    <th className="p-2.5 sm:p-4">Merkmal</th>
                    <th className="p-2.5 sm:p-4">Volvo XC60</th>
                    <th className="p-2.5 sm:p-4">Volvo XC90</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.label} className="border-b border-[var(--border)]">
                      <th className="p-2.5 sm:p-4 font-semibold">{row.label}</th>
                      <td className="p-2.5 sm:p-4 tabular-nums">{row.xc60}</td>
                      <td className="p-2.5 sm:p-4 tabular-nums">{row.xc90}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <p className="mt-4 leading-relaxed text-[var(--text-body)]">
            Der Vergleich wird gerade aktualisiert. Alle aktuell verfügbaren Fahrzeuge finden Sie im <Link href="/fahrzeuge" className="text-brand-primary underline">Fahrzeugbestand</Link>.
          </p>
        )}
      </section>

      <section aria-labelledby="unterschiede" className="py-12 border-t border-[var(--border)]">
        <h2 id="unterschiede" className="font-display text-3xl font-extrabold text-brand-tertiary">Die wichtigsten Unterschiede</h2>
        <div className="mt-7 space-y-7">
          <div>
            <h3 className="font-display text-xl font-bold">Platz und Sitze</h3>
            <p className="mt-2 leading-relaxed text-[var(--text-body)]">
              Der XC90 bietet eine dritte Sitzreihe und damit Platz für bis zu sieben Personen. Der XC60 ist ein Fünfsitzer. Wer nur gelegentlich
              mehr Personen befördert, sollte bei der Probefahrt prüfen, wie oft die dritte Reihe tatsächlich gebraucht würde – sie kostet beim
              Gepäck Platz, wenn sie aufgestellt ist.
            </p>
          </div>
          <div>
            <h3 className="font-display text-xl font-bold">Abmessungen im Alltag</h3>
            <p className="mt-2 leading-relaxed text-[var(--text-body)]">
              Der XC90 ist spürbar länger und breiter. Prüfen Sie vor dem Kauf Garage, Stellplatz und Parkhäuser, die Sie regelmäßig nutzen.
              Die genauen Maße stehen in der Zulassungsbescheinigung Teil I des jeweiligen Fahrzeugs.
            </p>
          </div>
          <div>
            <h3 className="font-display text-xl font-bold">Antrieb</h3>
            <p className="mt-2 leading-relaxed text-[var(--text-body)]">
              Beide Modelle sind im Bestand überwiegend als Plug-in-Hybrid mit Allrad vorhanden. Ein Plug-in-Hybrid lohnt sich besonders, wenn Sie
              zu Hause oder am Arbeitsplatz laden und viele kurze Strecken elektrisch fahren. Worauf Sie beim Kauf achten sollten, erklärt unser{" "}
              <Link href="/wissen/volvo-plug-in-hybrid-gebraucht" className="text-brand-primary underline">Ratgeber zum gebrauchten Volvo Plug-in-Hybrid</Link>.
            </p>
          </div>
          <div>
            <h3 className="font-display text-xl font-bold">Preis</h3>
            <p className="mt-2 leading-relaxed text-[var(--text-body)]">
              Der XC90 liegt als größeres Modell bei vergleichbarem Alter und vergleichbarer Laufleistung in der Regel über dem XC60. Die
              aktuellen Spannen zeigt die Tabelle oben.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="entscheidung" className="py-12 border-t border-[var(--border)]">
        <h2 id="entscheidung" className="font-display text-3xl font-extrabold text-brand-tertiary">Entscheidungshilfe in fünf Fragen</h2>
        <ol className="mt-7 space-y-4 list-decimal pl-5 leading-relaxed text-[var(--text-body)]">
          <li className="pl-2"><strong>Wie viele Personen fahren regelmäßig mit?</strong> Mehr als fünf: XC90. Bis fünf: beide Modelle.</li>
          <li className="pl-2"><strong>Wo parken Sie?</strong> Enge Garagen und Innenstadt sprechen für den kompakteren XC60.</li>
          <li className="pl-2"><strong>Können Sie laden?</strong> Mit Lademöglichkeit spielt ein Plug-in-Hybrid seine Stärken aus.</li>
          <li className="pl-2"><strong>Ziehen Sie einen Anhänger?</strong> Anhängelast und Anhängerkupplung stehen in den Fahrzeugdaten bzw. der Zulassungsbescheinigung.</li>
          <li className="pl-2"><strong>Welches Budget planen Sie?</strong> Vergleichen Sie Fahrzeuge mit ähnlicher Erstzulassung und Laufleistung.</li>
        </ol>
      </section>

      {hasData && (
        <section aria-labelledby="bestand" className="py-12 border-t border-[var(--border)]">
          <h2 id="bestand" className="font-display text-3xl font-extrabold text-brand-tertiary">Aktuell im Bestand</h2>
          <div className="mt-6 grid gap-10 md:grid-cols-2">
            <div className="min-w-0">
              <h3 className="font-display text-xl font-bold"><Link href="/fahrzeuge/volvo-xc60" className="hover:text-brand-primary">Volvo XC60 ({xc60.count})</Link></h3>
              <VehicleList cars={xc60.cars} />
            </div>
            <div className="min-w-0">
              <h3 className="font-display text-xl font-bold"><Link href="/fahrzeuge/volvo-xc90" className="hover:text-brand-primary">Volvo XC90 ({xc90.count})</Link></h3>
              <VehicleList cars={xc90.cars} />
            </div>
          </div>
          <Link href="/fahrzeuge" className="inline-block mt-8 text-sm font-bold text-brand-primary">Alle Fahrzeuge ansehen →</Link>
        </section>
      )}
    </ArticleLayout>
  );
}
