import Link from "next/link";
import { getCars, toSummary } from "@/lib/cars";
import { ContactActions } from "@/components/layout/contact-actions";
import { VehicleCard } from "@/components/vehicles/vehicle-card";

/**
 * Wird für verkaufte bzw. nicht mehr gelistete Fahrzeuge angezeigt (HTTP 404,
 * noindex). Statt einer Sackgasse werden aktuelle Fahrzeuge angeboten.
 */
export default async function VehicleNotFound() {
  const { cars } = await getCars();

  return (
    <main className="min-h-screen bg-white pt-28 pb-24">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
        <p className="font-body text-[11px] font-medium text-brand-neutral/70 tracking-[0.15em] uppercase mb-3">
          Fahrzeug nicht gefunden
        </p>
        <h1 className="font-display font-extrabold text-brand-tertiary leading-tight text-3xl sm:text-5xl max-w-[820px]">
          Dieses Fahrzeug ist nicht mehr im Bestand
        </h1>
        <p className="mt-5 max-w-[700px] leading-relaxed text-[var(--text-body)]">
          Das Fahrzeug wurde vermutlich bereits verkauft. Gern suchen wir ein
          vergleichbares Fahrzeug für Sie – oder Sie sehen sich den aktuellen
          Bestand an.
        </p>
        <ContactActions
          className="mt-7"
          whatsappText="Hallo, das Fahrzeug auf Ihrer Website ist nicht mehr verfügbar. Haben Sie ein vergleichbares Fahrzeug?"
        />

        {cars.length > 0 && (
          <section aria-labelledby="aktuell" className="mt-14">
            <h2 id="aktuell" className="font-display text-2xl font-extrabold text-brand-tertiary mb-6">
              Aktuelle Fahrzeuge
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {cars.slice(0, 6).map((car) => (
                <li key={car.id}>
                  <VehicleCard car={toSummary(car)} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <Link
          href="/fahrzeuge"
          className="inline-block mt-10 rounded-full border-2 border-brand-primary px-6 py-3 text-sm font-bold text-brand-primary"
        >
          Gesamten Fahrzeugbestand ansehen
        </Link>
      </div>
    </main>
  );
}
