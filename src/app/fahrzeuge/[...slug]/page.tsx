import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { SITE } from "@/lib/constants";
import { getCars, idFromSlug, toSummary, type VehicleDetail } from "@/lib/cars";
import { generateBreadcrumbSchema, generateDealerReferenceSchema, generateVehicleSchema } from "@/lib/seo-schema";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ContactActions } from "@/components/layout/contact-actions";
import { CarShowroom } from "@/components/sections/car-showroom";
import { VehicleCard, formatNumber, formatPrice } from "@/components/vehicles/vehicle-card";
import { engineCode } from "@/lib/inventory-stats";

/** Detailseiten werden per ISR erzeugt und höchstens alle 5 Minuten aktualisiert. */
export const revalidate = 300;

type Props = { params: Promise<{ slug: string[] }> };

export async function generateStaticParams() {
  const { cars } = await getCars();
  return cars.map((car) => ({ slug: [car.slug] }));
}

type Lookup =
  | { kind: "found"; car: VehicleDetail; cars: VehicleDetail[] }
  | { kind: "missing" }
  | { kind: "redirect"; href: string };

/**
 * Löst eine URL auf ein Fahrzeug auf. Ist die Bestandsquelle nicht erreichbar,
 * wird ein Fehler geworfen – so bleibt eine bereits generierte Seite erhalten,
 * statt fälschlich als 404 (verkauft) ausgeliefert zu werden.
 */
async function lookup(slug: string[]): Promise<Lookup> {
  if (slug.length !== 1) return { kind: "missing" };
  const id = idFromSlug(slug[0]);
  if (id == null) return { kind: "missing" };

  const { cars, error } = await getCars();
  if (error) throw new Error(`Fahrzeugbestand nicht verfügbar: ${error}`);

  const car = cars.find((item) => item.id === id);
  if (!car) return { kind: "missing" };
  if (car.slug !== slug[0]) return { kind: "redirect", href: car.href };
  return { kind: "found", car, cars };
}

const metaTitle = (car: VehicleDetail) =>
  `${car.name} ${car.state} ${car.year}, ${formatNumber(car.mileage)} km – ${formatPrice(car.price)} | Wuppertal`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await lookup(slug);
  if (result.kind !== "found") {
    return { title: "Fahrzeug nicht mehr verfügbar", robots: { index: false, follow: true } };
  }
  const { car } = result;
  const url = `${SITE.url}${car.href}`;
  // Kurzname statt kompletter Ausstattungszeile, damit das Snippet unter ~155 Zeichen bleibt.
  const shortName = [car.make, car.model, engineCode(car)].filter(Boolean).join(" ");
  const facts = `EZ ${car.year}, ${formatNumber(car.mileage)} km, ${car.ps} PS, ${car.fuel}, ${formatPrice(car.price)}`;
  const longDescription = `${shortName} ${car.state}: ${facts}. Probefahrt beim ${SITE.name} in Wuppertal vereinbaren.`;
  const description =
    longDescription.length <= 155 ? longDescription : `${shortName} ${car.state}: ${facts}. Probefahrt in Wuppertal vereinbaren.`;

  return {
    title: { absolute: metaTitle(car) },
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${car.fullName} | ${SITE.name}`,
      description,
      url,
      type: "website",
      siteName: SITE.name,
      locale: SITE.locale,
      images: car.image ? [{ url: car.image, alt: car.fullName }] : [{ url: "/og-image.png" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${car.fullName} | ${SITE.name}`,
      description,
      images: car.image ? [car.image] : ["/og-image.png"],
    },
  };
}

/** Wandelt die Markdown-artige Händlerbeschreibung in schlichte Absätze um. */
function descriptionBlocks(text: string) {
  return text
    .replace(/\*\*/g, "")
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);
}

export default async function FahrzeugDetailPage({ params }: Props) {
  const { slug } = await params;
  const result = await lookup(slug);
  if (result.kind === "missing") notFound();
  if (result.kind === "redirect") permanentRedirect(result.href);

  const { car, cars } = result;
  const related = cars.filter((item) => item.name === car.name && item.id !== car.id).slice(0, 3);
  const whatsappText = `Hallo, ich interessiere mich für Fahrzeug-Nr. ${car.number} (${car.fullName}).`;

  const facts: [string, string | null][] = [
    ["Fahrzeugnummer", car.number],
    ["Zustand", car.state],
    ["Erstzulassung", car.year],
    ["Kilometerstand", `${formatNumber(car.mileage)} km`],
    ["Leistung", `${car.kw} kW (${car.ps} PS)`],
    ["Kraftstoff", car.isPluginHybrid ? `${car.fuel} (Plug-in-Hybrid)` : car.fuel],
    ["Getriebe", car.transmission ? `${car.transmission}${car.gears ? `, ${car.gears} Gänge` : ""}` : null],
    ["Antrieb", car.drive],
    ["Karosserie", car.bodyType],
    ["Außenfarbe", car.color],
    ["Innenausstattung", car.interior],
    ["Türen / Sitze", car.doors && car.seats ? `${car.doors} / ${car.seats}` : null],
    ["Vorbesitzer", car.previousOwners != null ? String(car.previousOwners) : null],
    ["Unfallfrei", car.accidentFree == null ? null : car.accidentFree ? "Ja" : "Nein"],
    ["Garantie", car.warranty],
    ["Schadstoffklasse", car.emissionClass ? car.emissionClass.replace(/^euro/i, "Euro ") : null],
  ];

  const crumbs = [
    { name: "Startseite", href: "/" },
    { name: "Fahrzeuge", href: "/fahrzeuge" },
    { name: car.fullName, href: car.href },
  ];

  return (
    <main className="min-h-screen bg-white pt-28 pb-24">
      <JsonLd
        data={[
          generateVehicleSchema(car),
          generateDealerReferenceSchema(),
          generateBreadcrumbSchema(crumbs.map((c) => ({ name: c.name, url: `${SITE.url}${c.href === "/" ? "" : c.href}` }))),
        ]}
      />
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
        <Breadcrumbs items={crumbs} />

        <article>
          <header className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 items-start">
            <div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-brand-secondary/30 border border-[var(--border)]">
                {car.image && (
                  <Image
                    src={car.image}
                    alt={`${car.fullName} – Außenansicht`}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                  />
                )}
              </div>
              {car.images.length > 1 && (
                <ul className="grid grid-cols-4 gap-2 mt-2" aria-label="Weitere Fahrzeugbilder">
                  {car.images.slice(1, 5).map((src, index) => (
                    <li key={src} className="relative aspect-[4/3] overflow-hidden rounded-lg bg-brand-secondary/30">
                      <Image
                        src={src}
                        alt={`${car.fullName} – Bild ${index + 2}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 25vw, 14vw"
                      />
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <p className="font-body text-[11px] font-semibold tracking-[0.15em] uppercase text-brand-primary">
                {car.state} · Fahrzeug-Nr. {car.number}
              </p>
              <h1 className="font-display font-extrabold text-brand-tertiary leading-tight mt-2 text-3xl sm:text-4xl">
                {car.fullName}
              </h1>
              <p className="font-display text-3xl font-extrabold text-brand-tertiary mt-5">
                {formatPrice(car.price)}
              </p>
              {car.marginTaxation && car.price != null && (
                <p className="text-xs text-brand-neutral mt-1">
                  Differenzbesteuert nach § 25a UStG, MwSt. nicht ausweisbar.
                </p>
              )}
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-body)]">
                {car.confirmedAvailable
                  ? "Laut unserem Bestandssystem verfügbar."
                  : "Verfügbarkeit bitte vorab anfragen."}{" "}
                Für eine Probefahrt vereinbaren Sie bitte einen Termin am Standort{" "}
                {SITE.address.street}, {SITE.address.zip} {SITE.address.city}.
              </p>

              <ContactActions whatsappText={whatsappText} className="mt-6" />
              <a
                href="#anfrage"
                className="inline-block mt-4 text-sm font-bold text-brand-primary underline underline-offset-4"
              >
                Probefahrt oder Rückruf online anfragen
              </a>

              <dl className="grid grid-cols-2 gap-x-6 gap-y-3 mt-8 text-sm">
                {facts
                  .filter((fact): fact is [string, string] => Boolean(fact[1]))
                  .map(([term, value]) => (
                    <div key={term} className="border-b border-[var(--border)] pb-2">
                      <dt className="text-xs text-brand-neutral">{term}</dt>
                      <dd className="font-semibold text-brand-tertiary">{value}</dd>
                    </div>
                  ))}
              </dl>
            </div>
          </header>

          {car.equipment.length > 0 && (
            <section aria-labelledby="ausstattung" className="py-12 mt-12 border-t border-[var(--border)]">
              <h2 id="ausstattung" className="font-display text-2xl font-extrabold text-brand-tertiary">
                Ausstattung
              </h2>
              <ul className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-1.5 text-sm text-[var(--text-body)] list-disc pl-5">
                {car.equipment.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {car.description && (
            <section aria-labelledby="beschreibung" className="py-12 border-t border-[var(--border)] max-w-[900px]">
              <h2 id="beschreibung" className="font-display text-2xl font-extrabold text-brand-tertiary">
                Fahrzeugbeschreibung
              </h2>
              <details className="mt-4 group">
                <summary className="cursor-pointer text-sm font-bold text-brand-primary">
                  Vollständige Beschreibung und Herstellerausstattung anzeigen
                </summary>
                <div className="mt-4 space-y-4 text-sm leading-relaxed text-[var(--text-body)]">
                  {descriptionBlocks(car.description).map((block, index) => (
                    <p key={index} className="whitespace-pre-line">
                      {block}
                    </p>
                  ))}
                </div>
              </details>
            </section>
          )}

          <section id="anfrage" aria-labelledby="anfrage-heading" className="scroll-mt-28 py-12 border-t border-[var(--border)]">
            <h2 id="anfrage-heading" className="font-display text-2xl font-extrabold text-brand-tertiary">
              Alle Bilder, Anfrage und Probefahrt
            </h2>
            <p className="mt-3 max-w-[760px] text-sm leading-relaxed text-[var(--text-body)]">
              Im Showroom sehen Sie alle Fotos dieses Fahrzeugs und können eine
              Anfrage oder einen Probefahrtwunsch direkt an das {SITE.name} senden.
              Alternativ erreichen Sie uns telefonisch oder per WhatsApp.
            </p>
            <div className="mt-6">
              <CarShowroom />
            </div>
          </section>
        </article>

        {related.length > 0 && (
          <section aria-labelledby="aehnlich" className="py-12 border-t border-[var(--border)]">
            <h2 id="aehnlich" className="font-display text-2xl font-extrabold text-brand-tertiary mb-6">
              Weitere {car.name} im Bestand
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((item) => (
                <li key={item.id}>
                  <VehicleCard car={toSummary(item)} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-6 text-xs text-brand-neutral">
          Fahrzeugdaten werden automatisch aus unserem Bestandssystem übernommen.
          Alle Angaben ohne Gewähr; Irrtümer und Zwischenverkauf vorbehalten.{" "}
          <Link href="/fahrzeuge" className="underline">
            Zum gesamten Fahrzeugbestand
          </Link>
        </p>
      </div>
    </main>
  );
}
