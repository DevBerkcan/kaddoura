import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/constants";
import { getCars, toSummary, type VehicleDetail } from "@/lib/cars";
import { getCarsKeepingLastGood } from "@/lib/inventory-safe";
import { formatEuro, formatKm, formatMonth, formatRange, modelStats, todayGerman, type ModelStats } from "@/lib/inventory-stats";
import { modelPath, type ModelPage } from "@/lib/models";
import { WISSEN_ARTICLES } from "@/lib/wissen";
import {
  generateBreadcrumbSchema,
  generateDealerReferenceSchema,
  generateFAQSchema,
  generateVehicleItemListSchema,
} from "@/lib/seo-schema";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ContactActions } from "@/components/layout/contact-actions";
import { VehicleCard } from "@/components/vehicles/vehicle-card";

const priceRange = (stats: ModelStats) => formatRange(stats.priceMin, stats.priceMax, formatEuro);

export async function modelPageMetadata(page: ModelPage): Promise<Metadata> {
  const { cars } = await getCars();
  const stats = modelStats(cars, page.model);
  const url = `${SITE.url}${modelPath(page)}`;
  const title = `${page.name} gebraucht in Wuppertal | ${SITE.name}`;
  const long = `${stats.count} ${page.name} als Jahres- und Gebrauchtwagen in Wuppertal, ${priceRange(stats)}: Kilometerstand, Ausstattung, Probefahrt.`;
  const short = `${stats.count} ${page.name} als Jahres- und Gebrauchtwagen in Wuppertal mit Preis, Kilometerstand und Ausstattung. Probefahrt anfragen.`;
  const description =
    stats.count > 0
      ? long.length <= 155 ? long : short
      : `${page.name} gebraucht in Wuppertal: aktuell nicht im Bestand. Fragen Sie beim ${SITE.name} nach kommenden Fahrzeugen.`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    // Ohne Bestand ist die Seite dünn: nicht indexieren, Links aber folgen.
    ...(stats.count === 0 ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title,
      description,
      type: "website",
      url,
      siteName: SITE.name,
      locale: SITE.locale,
      images: stats.cars[0]?.image ? [{ url: stats.cars[0].image, alt: stats.cars[0].fullName }] : undefined,
    },
  };
}

function buildFaqs(page: ModelPage, stats: ModelStats) {
  const hybridShare =
    stats.count > 0 && stats.pluginHybrids > 0
      ? ` ${stats.pluginHybrids} davon ${stats.pluginHybrids === 1 ? "ist ein" : "sind"} Plug-in-${stats.pluginHybrids === 1 ? "Hybrid" : "Hybride"}.`
      : "";
  return [
    {
      question: `Wie viele ${page.name} hat das ${SITE.name} im Bestand?`,
      answer:
        stats.count > 0
          ? `Am ${todayGerman()} sind ${stats.count} ${page.name} im Bestand, mit Preisen von ${priceRange(stats)} und Erstzulassungen von ${formatMonth(stats.registrationMin)} bis ${formatMonth(stats.registrationMax)}.${hybridShare}`
          : `Aktuell ist kein ${page.name} online gelistet. Fragen Sie gern nach kommenden Fahrzeugen.`,
    },
    {
      question: `Kann ich einen ${page.name} in Wuppertal Probe fahren?`,
      answer: `Ja. Vereinbaren Sie telefonisch unter ${SITE.phone} oder per WhatsApp einen Termin am Standort ${SITE.address.street}, ${SITE.address.zip} ${SITE.address.city} und nennen Sie die Fahrzeugnummer. Bei längerer Anreise ist vorab eine Live-Besichtigung per WhatsApp-Video möglich.`,
    },
    {
      question: `Kann ich mein jetziges Auto beim Kauf eines ${page.name} in Zahlung geben?`,
      answer: `Ja. Das ${SITE.name} bewertet Ihr vorhandenes Fahrzeug und erstellt ein Angebot für die Inzahlungnahme.`,
    },
  ];
}

export async function ModelPageView({ page }: { page: ModelPage }) {
  const cars: VehicleDetail[] = await getCarsKeepingLastGood();
  const stats = modelStats(cars, page.model);
  const path = modelPath(page);
  const url = `${SITE.url}${path}`;
  const faqs = buildFaqs(page, stats);
  const articles = page.articles
    .map((articlePath) => WISSEN_ARTICLES.find((article) => article.path === articlePath))
    .filter((article): article is NonNullable<typeof article> => Boolean(article));
  const sorted = [...stats.cars].sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));

  const facts: { label: string; value: string }[] = [
    { label: "Im Bestand", value: String(stats.count) },
    { label: "Preise", value: priceRange(stats) },
    { label: "Laufleistung", value: formatRange(stats.mileageMin, stats.mileageMax, formatKm) },
    { label: "Erstzulassung", value: `${formatMonth(stats.registrationMin)} – ${formatMonth(stats.registrationMax)}` },
    { label: "Motorisierungen", value: stats.engines.join(", ") || "–" },
    { label: "Sitzplätze", value: stats.seats.join(" oder ") || "–" },
  ];

  return (
    <main className="min-h-screen bg-white pt-28 pb-24">
      <JsonLd
        data={[
          generateBreadcrumbSchema([
            { name: "Startseite", url: SITE.url },
            { name: "Fahrzeuge", url: `${SITE.url}/fahrzeuge` },
            { name: page.name, url },
          ]),
          ...(sorted.length ? [generateVehicleItemListSchema(sorted, { path, name: `${page.name} im Bestand von ${SITE.name}` })] : []),
          generateDealerReferenceSchema(),
          generateFAQSchema(faqs),
        ]}
      />
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
        <Breadcrumbs
          items={[
            { name: "Startseite", href: "/" },
            { name: "Fahrzeuge", href: "/fahrzeuge" },
            { name: page.name, href: path },
          ]}
        />

        <header className="mb-10 max-w-[820px]">
          <p className="font-body text-[11px] font-medium text-brand-neutral/70 tracking-[0.15em] uppercase mb-3">
            {page.name} · Wuppertal
          </p>
          <h1 className="font-display font-extrabold text-brand-tertiary leading-tight [hyphens:manual]" style={{ fontSize: "clamp(32px, 5.5vw, 60px)" }}>
            {page.name} gebraucht in Wuppertal
          </h1>
          <p className="font-body text-brand-tertiary mt-5 text-lg leading-relaxed">
            {stats.count > 0 ? (
              <>
                Aktuell {stats.count === 1 ? "ist" : "sind"} <strong>{stats.count} {page.name}</strong> beim {SITE.name} in Wuppertal im Bestand
                {stats.pluginHybrids > 0 ? <>, davon {stats.pluginHybrids} als Plug-in-Hybrid</> : null}. Jedes Fahrzeug hat eine eigene Seite mit
                Preis, Kilometerstand, Erstzulassung und Ausstattung.
              </>
            ) : (
              <>Aktuell ist kein {page.name} online gelistet. Fragen Sie gern nach kommenden Fahrzeugen.</>
            )}
          </p>
          <p className="font-body text-[var(--text-body)] mt-4 leading-relaxed">{page.about}</p>
        </header>

        {stats.count > 0 && (
          <section aria-labelledby="eckdaten" className="mb-12">
            <h2 id="eckdaten" className="sr-only">Eckdaten des Bestands</h2>
            <dl className="grid grid-cols-2 lg:grid-cols-3 gap-px rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--border)]">
              {facts.map((fact) => (
                <div key={fact.label} className="bg-white p-4 sm:p-5 min-w-0">
                  <dt className="font-body text-[11px] uppercase tracking-[0.12em] text-brand-neutral/80">{fact.label}</dt>
                  <dd className="mt-1 font-display text-base sm:text-lg font-bold text-brand-tertiary tabular-nums break-words">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm text-brand-neutral">Stand: {todayGerman()}. Maßgeblich sind die Angaben im jeweiligen Fahrzeugangebot.</p>
          </section>
        )}

        {sorted.length > 0 && (
          <section aria-labelledby="fahrzeuge" className="py-10 border-t border-[var(--border)]">
            <h2 id="fahrzeuge" className="font-display text-2xl sm:text-3xl font-extrabold text-brand-tertiary mb-6">
              Alle {page.name} im Bestand, nach Preis sortiert
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {sorted.map((car) => (
                <li key={car.id}>
                  <VehicleCard car={toSummary(car)} />
                </li>
              ))}
            </ul>
          </section>
        )}

        {articles.length > 0 && (
          <section aria-labelledby="ratgeber" className="py-10 border-t border-[var(--border)] max-w-[850px]">
            <h2 id="ratgeber" className="font-display text-2xl font-extrabold text-brand-tertiary">Entscheidungshilfe</h2>
            <ul className="mt-4 space-y-2">
              {articles.map((article) => (
                <li key={article.path}>
                  <Link href={article.path} className="text-brand-primary font-semibold hover:underline">{article.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="faq" className="py-10 border-t border-[var(--border)] max-w-[850px]">
          <h2 id="faq" className="font-display text-2xl sm:text-3xl font-extrabold text-brand-tertiary">Häufige Fragen</h2>
          <div className="mt-6 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="font-display text-lg font-bold text-brand-tertiary">{faq.question}</h3>
                <p className="mt-2 leading-relaxed text-[var(--text-body)]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-label="Kontakt" className="py-10 border-t border-[var(--border)]">
          <p className="font-body text-brand-tertiary text-lg mb-5">
            Fragen zu einem {page.name}? Wir beraten Sie persönlich – vor Ort in Wuppertal, telefonisch oder per WhatsApp.
          </p>
          <ContactActions whatsappText={`Hallo, ich interessiere mich für einen ${page.name}.`} />
          <p className="mt-6">
            <Link href="/fahrzeuge" className="text-brand-primary font-semibold hover:underline">Gesamten Fahrzeugbestand ansehen →</Link>
          </p>
        </section>
      </div>
    </main>
  );
}
