import Link from "next/link";
import type { ReactNode } from "react";
import { SITE } from "@/lib/constants";
import { JsonLd } from "@/components/seo/json-ld";
import { generateArticleSchema, generateBreadcrumbSchema, generateDealerReferenceSchema, generateFAQSchema } from "@/lib/seo-schema";
import { formatGermanDate, type WissenArticle } from "@/lib/wissen";

type Faq = { question: string; answer: string };

/**
 * Gemeinsames Gerüst für Ratgeber: Breadcrumb, H1, Kurzantwort, Herausgeber
 * und Datum, Quellen, Abschluss-CTA sowie Article-, Breadcrumb- und FAQ-Schema.
 */
export function ArticleLayout({
  article,
  heading,
  intro,
  faqs = [],
  sources = [],
  children,
}: {
  article: WissenArticle;
  heading: string;
  /** Kurzantwort direkt unter der H1 (answer-first). */
  intro: ReactNode;
  faqs?: Faq[];
  sources?: { label: string; href: string }[];
  children: ReactNode;
}) {
  const pageUrl = `${SITE.url}${article.path}`;
  const crumbName = article.title.split(":")[0];

  return (
    <main className="bg-white pt-28 pb-24">
      <JsonLd
        data={[
          generateArticleSchema({
            path: article.path,
            title: article.title,
            description: article.description,
            datePublished: article.datePublished,
            dateModified: article.dateModified,
            image: article.image,
          }),
          generateDealerReferenceSchema(),
          generateBreadcrumbSchema([
            { name: "Startseite", url: SITE.url },
            { name: "Wissen", url: `${SITE.url}/wissen` },
            { name: crumbName, url: pageUrl },
          ]),
          ...(faqs.length ? [generateFAQSchema(faqs)] : []),
        ]}
      />

      <article className="max-w-[900px] mx-auto px-6 sm:px-10">
        <header className="py-12">
          <nav aria-label="Breadcrumb" className="text-sm text-brand-neutral mb-5">
            <Link href="/wissen" className="hover:text-brand-primary">Wissen</Link> / {crumbName}
          </nav>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-brand-primary mb-3">{article.category}</p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-tight text-brand-tertiary hyphens-auto break-words">
            {heading}
          </h1>
          <div className="mt-6 text-lg leading-relaxed text-[var(--text-body)]">{intro}</div>
          <div className="mt-5 text-sm text-brand-neutral">
            Herausgeber: {SITE.legalName} ·{" "}
            <time dateTime={article.dateModified}>Aktualisiert am {formatGermanDate(article.dateModified)}</time>
          </div>
        </header>

        {children}

        {faqs.length > 0 && (
          <section aria-labelledby="faq" className="py-12 border-t border-[var(--border)]">
            <h2 id="faq" className="font-display text-3xl font-extrabold text-brand-tertiary">Häufige Fragen</h2>
            <div className="mt-7 space-y-7">
              {faqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="font-display text-xl font-bold">{faq.question}</h3>
                  <p className="mt-2 leading-relaxed text-[var(--text-body)]">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {sources.length > 0 && (
          <section aria-labelledby="quellen" className="py-12 border-t border-[var(--border)]">
            <h2 id="quellen" className="font-display text-2xl font-extrabold text-brand-tertiary">Quellen und weiterführende Informationen</h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed">
              {sources.map((source) => (
                <li key={source.href}>
                  <a className="text-brand-primary underline break-words" href={source.href} target="_blank" rel="noopener noreferrer">{source.label}</a>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-brand-neutral">Dieser Ratgeber bietet eine allgemeine Orientierung und ersetzt keine Rechts- oder Sachverständigenberatung.</p>
          </section>
        )}

        <aside className="rounded-2xl bg-brand-primary p-8 sm:p-10 text-white">
          <h2 className="font-display text-2xl font-bold">Fahrzeuge vor Ort vergleichen</h2>
          <p className="mt-3 text-white/80 leading-relaxed">
            Am Standort in der {SITE.address.street} in Wuppertal stehen die Fahrzeuge direkt nebeneinander – oder Sie sehen sie vorab live per WhatsApp-Video.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <Link href="/fahrzeuge" className="rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-primary">Aktuellen Bestand ansehen</Link>
            <Link href="/kontakt" className="rounded-full border border-white/50 px-6 py-3 text-sm font-bold">Probefahrt vereinbaren</Link>
          </div>
        </aside>
      </article>
    </main>
  );
}
