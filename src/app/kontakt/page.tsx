import type { Metadata } from "next";
import Link from "next/link";
import { SITE, TEAM } from "@/lib/constants";
import {
  generateBreadcrumbSchema,
  generateContactPageSchema,
  generateOrganizationSchema,
} from "@/lib/seo-schema";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ContactActions } from "@/components/layout/contact-actions";

const pageUrl = `${SITE.url}/kontakt`;
const title = `Kontakt & Anfahrt | ${SITE.name} in Wuppertal-Elberfeld`;
const description = `${SITE.name}, ${SITE.address.street}, ${SITE.address.zip} ${SITE.address.city}: Öffnungszeiten, Telefon, WhatsApp, E-Mail und Route. Probefahrt und Besichtigung vereinbaren.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title,
    description,
    url: pageUrl,
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
    images: [{ url: "/ueber-uns.jpg", alt: `Standort von ${SITE.name} in Wuppertal` }],
  },
};

const tel = (n: string) => `tel:${n.replace(/[\s()]/g, "").replace("+490", "+49")}`;

const osmUrl = `https://www.openstreetmap.org/?mlat=${SITE.geo.latitude}&mlon=${SITE.geo.longitude}#map=18/${SITE.geo.latitude}/${SITE.geo.longitude}`;

const hours: [string, string][] = [
  ["Montag – Freitag", SITE.hours.weekdays],
  ["Samstag", SITE.hours.saturday],
  ["Sonntag", SITE.hours.sunday],
];

const routes: [string, string][] = [
  [
    "Fahrzeug anfragen oder Probefahrt vereinbaren",
    "Am schnellsten über das Anfrageformular auf der jeweiligen Fahrzeugseite, telefonisch oder per WhatsApp. Bitte die Fahrzeugnummer angeben.",
  ],
  [
    "Inzahlungnahme Ihres Fahrzeugs",
    "Telefonisch oder per WhatsApp. Hilfreich für eine erste Einschätzung sind Marke, Modell, Erstzulassung, Kilometerstand, Ausstattung, bekannte Schäden und einige Fotos.",
  ],
  [
    "Kauf für den Export",
    `Per E-Mail an ${SITE.salesEmail} oder telefonisch. Wir sprechen Deutsch, Englisch und Arabisch.`,
  ],
  [
    "Verwaltung, Rechnungen und Unterlagen",
    `Per E-Mail an ${SITE.email} oder unter ${SITE.phoneLandline}.`,
  ],
];

export default function KontaktPage() {
  const sales = TEAM[0];

  return (
    <main className="bg-white pt-28 pb-24">
      <JsonLd
        data={[
          generateOrganizationSchema(),
          generateContactPageSchema(),
          generateBreadcrumbSchema([
            { name: "Startseite", url: SITE.url },
            { name: "Kontakt und Anfahrt", url: pageUrl },
          ]),
        ]}
      />
      <article className="max-w-[1100px] mx-auto px-6 sm:px-10">
        <Breadcrumbs
          items={[
            { name: "Startseite", href: "/" },
            { name: "Kontakt und Anfahrt", href: "/kontakt" },
          ]}
        />

        <header className="pb-10 max-w-[860px]">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-brand-primary mb-4">
            Standort Wuppertal
          </p>
          <h1 className="font-display font-extrabold text-brand-tertiary leading-tight text-4xl sm:text-5xl">
            Kontakt und Anfahrt zum {SITE.name}
          </h1>
          <p className="text-lg leading-relaxed text-[var(--text-body)] mt-6">
            Das {SITE.name} befindet sich in der{" "}
            <strong>
              {SITE.address.street}, {SITE.address.zip} {SITE.address.city}
            </strong>{" "}
            – im Stadtbezirk {SITE.address.district} (Quartier {SITE.address.quarter}).
            Geöffnet ist montags bis freitags von {SITE.hours.weekdays} und
            samstags von {SITE.hours.saturday}; sonntags ist geschlossen.
          </p>
          <p className="leading-relaxed text-[var(--text-body)] mt-4">{SITE.brandRelation}</p>
          <ContactActions className="mt-8" />
        </header>

        <div className="grid md:grid-cols-2 gap-6">
          <section aria-labelledby="erreichbarkeit" className="rounded-2xl border border-[var(--border)] p-7">
            <h2 id="erreichbarkeit" className="font-display text-2xl font-extrabold text-brand-tertiary">
              So erreichen Sie uns
            </h2>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-brand-neutral">Adresse</dt>
                <dd className="mt-1 text-brand-tertiary">
                  {SITE.legalName}
                  <br />
                  {SITE.address.street}
                  <br />
                  {SITE.address.zip} {SITE.address.city}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-brand-neutral">
                  Verkauf ({sales.name})
                </dt>
                <dd className="mt-1">
                  <a href={tel(SITE.phone)} className="text-brand-primary font-semibold">{SITE.phone}</a>
                  {" · "}
                  <a href={tel(SITE.phone2)} className="text-brand-primary font-semibold">{SITE.phone2}</a>
                  <br />
                  <a href={`mailto:${SITE.salesEmail}`} className="text-brand-primary">{SITE.salesEmail}</a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-brand-neutral">Büro und Verwaltung</dt>
                <dd className="mt-1">
                  <a href={tel(SITE.phoneLandline)} className="text-brand-primary font-semibold">{SITE.phoneLandline}</a>
                  <br />
                  <a href={`mailto:${SITE.email}`} className="text-brand-primary">{SITE.email}</a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-brand-neutral">Beratungssprachen</dt>
                <dd className="mt-1 text-brand-tertiary">{SITE.languages.join(" · ")}</dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="oeffnungszeiten" className="rounded-2xl border border-[var(--border)] p-7">
            <h2 id="oeffnungszeiten" className="font-display text-2xl font-extrabold text-brand-tertiary">
              Öffnungszeiten
            </h2>
            <table className="mt-5 w-full text-sm">
              <tbody>
                {hours.map(([day, time]) => (
                  <tr key={day} className="border-b border-[var(--border)]">
                    <th scope="row" className="py-2.5 text-left font-medium text-brand-tertiary">{day}</th>
                    <td className="py-2.5 text-right text-[var(--text-body)]">{time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-sm leading-relaxed text-brand-neutral">
              Damit Ihr Wunschfahrzeug bereitsteht, vereinbaren Sie Besichtigung
              und Probefahrt am besten vorab.
            </p>
          </section>
        </div>

        <section aria-labelledby="anfahrt" className="py-14 mt-8 border-t border-[var(--border)] max-w-[860px]">
          <h2 id="anfahrt" className="font-display text-3xl font-extrabold text-brand-tertiary">
            Anfahrt
          </h2>
          <p className="mt-4 leading-relaxed text-[var(--text-body)]">
            Geben Sie für die Navigation die Adresse{" "}
            <strong>{SITE.address.street}, {SITE.address.zip} {SITE.address.city}</strong>{" "}
            ein oder öffnen Sie die Route direkt:
          </p>
          <ul className="mt-4 space-y-2">
            <li>
              <a href={SITE.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-brand-primary font-semibold hover:underline">
                Route mit Google Maps planen
              </a>
            </li>
            <li>
              <a href={osmUrl} target="_blank" rel="noopener noreferrer" className="text-brand-primary font-semibold hover:underline">
                Standort auf OpenStreetMap ansehen
              </a>
            </li>
          </ul>
          <p className="mt-4 text-sm text-brand-neutral">
            Wer nicht direkt nach Wuppertal kommen kann, kann Fahrzeuge vorab per
            WhatsApp-Video besichtigen.
          </p>
        </section>

        <section aria-labelledby="anliegen" className="py-14 border-t border-[var(--border)] max-w-[860px]">
          <h2 id="anliegen" className="font-display text-3xl font-extrabold text-brand-tertiary">
            Der richtige Weg für Ihr Anliegen
          </h2>
          <dl className="mt-6 space-y-6">
            {routes.map(([question, answer]) => (
              <div key={question}>
                <dt className="font-display text-lg font-bold text-brand-tertiary">{question}</dt>
                <dd className="mt-1.5 leading-relaxed text-[var(--text-body)]">{answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <aside className="rounded-2xl bg-brand-primary p-8 sm:p-10 text-white">
          <h2 className="font-display text-2xl font-bold">Fahrzeug schon gefunden?</h2>
          <p className="mt-3 text-white/80 leading-relaxed">
            Auf jeder Fahrzeugseite finden Sie Preis, Ausstattung und ein
            Anfrageformular für Ihre Probefahrt.
          </p>
          <Link href="/fahrzeuge" className="inline-block mt-6 rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-primary">
            Fahrzeugbestand ansehen
          </Link>
        </aside>
      </article>
    </main>
  );
}
