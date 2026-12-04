import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/constants";
import { getCars, toSummary, type VehicleDetail } from "@/lib/cars";
import {
  generateBreadcrumbSchema,
  generateVehicleCollectionPageSchema,
  generateVehicleItemListSchema,
} from "@/lib/seo-schema";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ContactActions } from "@/components/layout/contact-actions";
import { VehicleCard } from "@/components/vehicles/vehicle-card";
import { MODEL_PAGES, modelPath } from "@/lib/models";
import { isModel } from "@/lib/inventory-stats";

/** Bestand höchstens alle 5 Minuten neu rendern (ISR). */
export const revalidate = 300;

const pageUrl = `${SITE.url}/fahrzeuge`;

const anchorFor = (name: string) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

function groupByModel(cars: VehicleDetail[]) {
  const groups = new Map<string, VehicleDetail[]>();
  for (const car of cars) {
    groups.set(car.name, [...(groups.get(car.name) ?? []), car]);
  }
  return [...groups.entries()].sort((a, b) => b[1].length - a[1].length);
}

/** Volvo-Fokus nur behaupten, wenn er im echten Bestand klar überwiegt. */
const isVolvoFocused = (cars: VehicleDetail[]) =>
  cars.length > 0 &&
  cars.filter((car) => car.make.toLowerCase() === "volvo").length / cars.length >= 0.8;

export async function generateMetadata(): Promise<Metadata> {
  const { cars } = await getCars();
  const volvo = isVolvoFocused(cars);
  const title = volvo
    ? "Volvo-Jahreswagen & Gebrauchtwagen in Wuppertal | Autocenter Kaddoura"
    : "Jahreswagen & Gebrauchtwagen in Wuppertal | Autocenter Kaddoura";
  const models = groupByModel(cars)
    .slice(0, 4)
    .map(([name]) => name.replace(/^Volvo\s+/i, ""))
    .join(", ");
  // Anzahl bezieht sich auf alle Fahrzeuge; der Bestand ist nicht zwingend markenrein.
  const lead = cars.length ? `${cars.length} Fahrzeuge, vor allem junge Volvo-Jahreswagen` : "Junge Volvo-Jahreswagen und Gebrauchtwagen";
  const withModels = `${lead}${models ? ` (u. a. ${models})` : ""}, in Wuppertal: Preis, Kilometerstand, Ausstattung. Probefahrt anfragen.`;
  const withoutModels = `${lead} in Wuppertal mit Preis, Kilometerstand und Ausstattung. Probefahrt anfragen.`;
  // Snippet unter ~155 Zeichen halten; die Modellliste fällt bei Bedarf weg.
  const description = volvo
    ? withModels.length <= 155 ? withModels : withoutModels
    : "Aktueller Bestand an Jahreswagen und Gebrauchtwagen in Wuppertal mit Preis, Kilometerstand und Ausstattung. Probefahrt beim Autocenter Kaddoura.";

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: pageUrl },
    openGraph: {
      title,
      description,
      type: "website",
      url: pageUrl,
      siteName: SITE.name,
      locale: SITE.locale,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `Fahrzeugbestand von ${SITE.name}` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
  };
}

export default async function FahrzeugePage() {
  const { cars, error } = await getCars();
  const groups = groupByModel(cars);
  const volvo = isVolvoFocused(cars);
  const electrified = cars.filter((car) => car.isElectric || car.isPluginHybrid);
  const jahreswagen = cars.filter((car) => car.state === "Jahreswagen").length;

  const schemas = [
    generateBreadcrumbSchema([
      { name: "Startseite", url: SITE.url },
      { name: "Fahrzeuge", url: pageUrl },
    ]),
    generateVehicleCollectionPageSchema(),
    ...(cars.length ? [generateVehicleItemListSchema(cars)] : []),
  ];

  return (
    <main className="min-h-screen bg-white pt-28 pb-24">
      <JsonLd data={schemas} />
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
        <Breadcrumbs
          items={[
            { name: "Startseite", href: "/" },
            { name: "Fahrzeuge", href: "/fahrzeuge" },
          ]}
        />

        <header className="mb-12 max-w-[820px]">
          <p className="font-body text-[11px] font-medium text-brand-neutral/70 tracking-[0.15em] uppercase mb-3">
            Fahrzeugbestand in Wuppertal
          </p>
          <h1
            className="font-display font-extrabold text-brand-tertiary leading-tight"
            style={{ fontSize: "clamp(32px, 5.5vw, 60px)" }}
          >
            {volvo
              ? "Volvo-Jahreswagen und Gebrauchtwagen in Wuppertal"
              : "Jahreswagen und Gebrauchtwagen in Wuppertal"}
          </h1>

          {cars.length > 0 ? (
            <p className="font-body text-brand-tertiary mt-5 text-lg leading-relaxed">
              Aktuell {cars.length === 1 ? "ist" : "sind"} <strong>{cars.length} Fahrzeuge</strong>{" "}
              beim {SITE.name} in Wuppertal im Bestand, davon {jahreswagen} Jahreswagen.
              Im Angebot:{" "}
              {groups.map(([name, list], index) => (
                <span key={name}>
                  <a href={`#${anchorFor(name)}`} className="text-brand-primary font-semibold hover:underline">
                    {name} ({list.length})
                  </a>
                  {index < groups.length - 1 ? ", " : "."}
                </span>
              ))}
            </p>
          ) : (
            <p className="font-body text-brand-tertiary mt-5 text-lg leading-relaxed">
              {error
                ? "Der Fahrzeugbestand kann gerade nicht geladen werden. Bitte versuchen Sie es in wenigen Minuten erneut oder fragen Sie uns direkt nach verfügbaren Fahrzeugen."
                : "Derzeit sind keine Fahrzeuge online gelistet. Fragen Sie uns gern direkt nach kommenden Fahrzeugen."}
            </p>
          )}

          <p className="font-body text-[var(--text-body)] mt-4 leading-relaxed">
            {SITE.brandRelation} Jedes Fahrzeug hat eine eigene Seite mit Preis,
            Kilometerstand, Ausstattung und Anfrageformular für eine Probefahrt.
          </p>

          <ContactActions className="mt-7" />
        </header>

        {groups.map(([name, list]) => {
          const modelPage = MODEL_PAGES.find((page) => list[0]?.make.toLowerCase() === "volvo" && isModel(list[0], page.model));
          return (
          <section
            key={name}
            id={anchorFor(name)}
            aria-labelledby={`${anchorFor(name)}-heading`}
            className="scroll-mt-28 py-10 border-t border-[var(--border)]"
          >
            <h2
              id={`${anchorFor(name)}-heading`}
              className="font-display text-2xl sm:text-3xl font-extrabold text-brand-tertiary mb-6"
            >
              {name}{" "}
              <span className="text-brand-neutral/70 font-bold text-xl">
                ({list.length} {list.length === 1 ? "Fahrzeug" : "Fahrzeuge"})
              </span>
            </h2>
            {modelPage && (
              <p className="-mt-3 mb-6">
                <Link href={modelPath(modelPage)} className="text-brand-primary font-semibold hover:underline">
                  {modelPage.name} gebraucht in Wuppertal: Übersicht mit Preisen und Eckdaten →
                </Link>
              </p>
            )}
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {list.map((car) => (
                <li key={car.id}>
                  <VehicleCard car={toSummary(car)} />
                </li>
              ))}
            </ul>
          </section>
          );
        })}

        <aside aria-label="Ratgeber" className="py-10 border-t border-[var(--border)] max-w-[850px]">
          <h2 className="font-display text-2xl font-extrabold text-brand-tertiary">Entscheidungshilfe</h2>
          <ul className="mt-4 space-y-2">
            <li><Link href="/wissen/volvo-xc60-oder-xc90" className="text-brand-primary font-semibold hover:underline">Volvo XC60 oder XC90 gebraucht: Welches SUV passt?</Link></li>
            <li><Link href="/wissen/volvo-plug-in-hybrid-gebraucht" className="text-brand-primary font-semibold hover:underline">Volvo Plug-in-Hybrid gebraucht kaufen: Worauf achten?</Link></li>
            <li><Link href="/wissen/volvo-ex30-ex40-gebraucht" className="text-brand-primary font-semibold hover:underline">Volvo EX30 und EX40 gebraucht kaufen: Unterschiede und Checkliste</Link></li>
            <li><Link href="/wissen/gebrauchtwagenkauf" className="text-brand-primary font-semibold hover:underline">Gebrauchtwagen oder Jahreswagen: Unterschiede und Kaufcheck</Link></li>
          </ul>
        </aside>

        {electrified.length > 0 && (
          <section aria-labelledby="elektro" className="py-12 border-t border-[var(--border)] max-w-[850px]">
            <h2 id="elektro" className="font-display text-2xl sm:text-3xl font-extrabold text-brand-tertiary">
              Elektro und Plug-in-Hybrid
            </h2>
            <p className="mt-4 leading-relaxed text-[var(--text-body)]">
              {electrified.length} der aktuell angebotenen Fahrzeuge{" "}
              {electrified.length === 1 ? "hat" : "haben"} einen vollelektrischen
              Antrieb oder einen Plug-in-Hybridantrieb:
            </p>
            <ul className="mt-4 space-y-2">
              {electrified.map((car) => (
                <li key={car.id}>
                  <Link href={car.href} className="text-brand-primary font-semibold hover:underline">
                    {car.fullName}
                  </Link>{" "}
                  <span className="text-brand-neutral">
                    – {car.isElectric ? "Elektro" : "Plug-in-Hybrid"}, {car.year}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-brand-neutral">
              Angaben zu Reichweite, Ladeleistung und Batterie gelten je Fahrzeug
              und Ausstattung. Allgemeine technische Informationen zu den Modellen
              veröffentlicht der Hersteller auf{" "}
              <a
                href="https://www.volvocars.com/de/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-primary underline"
              >
                volvocars.com/de
              </a>
              . Fragen zum konkreten Fahrzeug beantworten wir persönlich.
            </p>
          </section>
        )}

        <section aria-labelledby="ablauf" className="py-12 border-t border-[var(--border)] max-w-[850px]">
          <h2 id="ablauf" className="font-display text-2xl sm:text-3xl font-extrabold text-brand-tertiary">
            So fragen Sie ein Fahrzeug oder eine Probefahrt an
          </h2>
          <ol className="mt-5 space-y-3 list-decimal pl-5 leading-relaxed text-[var(--text-body)]">
            <li>Fahrzeug auswählen und die Fahrzeugnummer auf der Detailseite notieren.</li>
            <li>
              Über das Anfrageformular auf der Fahrzeugseite, telefonisch unter{" "}
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="text-brand-primary font-semibold">
                {SITE.phone}
              </a>{" "}
              oder per WhatsApp Verfügbarkeit und Termin für die Probefahrt abstimmen.
            </li>
            <li>
              Vor Ort in der {SITE.address.street} besichtigen oder vorab per
              WhatsApp-Video ansehen. Inzahlungnahme, Zulassung und optionale
              Garantie können dabei besprochen werden –{" "}
              <Link href="/leistungen" className="text-brand-primary font-semibold">
                alle Leistungen im Überblick
              </Link>
              .
            </li>
          </ol>
          <p className="mt-6 text-xs text-brand-neutral">
            Fahrzeugdaten werden automatisch aus unserem Bestandssystem übernommen
            und regelmäßig aktualisiert. Alle Angaben ohne Gewähr; Irrtümer und
            Zwischenverkauf vorbehalten.
          </p>
        </section>
      </div>
    </main>
  );
}
