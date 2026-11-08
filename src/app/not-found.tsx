import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/constants";
import { ContactActions } from "@/components/layout/contact-actions";

export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  robots: { index: false, follow: true },
};

const links = [
  { href: "/fahrzeuge", label: "Aktueller Fahrzeugbestand" },
  { href: "/leistungen", label: "Leistungen rund um den Autokauf" },
  { href: "/kontakt", label: "Kontakt, Öffnungszeiten und Anfahrt" },
  { href: "/wissen", label: "Ratgeber zum Gebrauchtwagenkauf" },
];

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white pt-28 pb-24">
      <div className="max-w-[900px] mx-auto px-6 sm:px-10">
        <p className="font-body text-[11px] font-medium text-brand-neutral/70 tracking-[0.15em] uppercase mb-3">
          Fehler 404
        </p>
        <h1 className="font-display font-extrabold text-brand-tertiary leading-tight text-3xl sm:text-5xl">
          Diese Seite gibt es nicht (mehr)
        </h1>
        <p className="mt-5 leading-relaxed text-[var(--text-body)]">
          Die aufgerufene Adresse wurde nicht gefunden. Vielleicht hilft Ihnen
          einer dieser Links weiter – oder Sie kontaktieren das {SITE.name} direkt.
        </p>
        <ul className="mt-6 space-y-2">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-brand-primary font-semibold hover:underline">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <ContactActions className="mt-8" />
      </div>
    </main>
  );
}
