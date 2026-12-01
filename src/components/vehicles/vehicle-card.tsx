import Image from "next/image";
import Link from "next/link";
import { Calendar, Fuel, Gauge, Zap } from "lucide-react";
import type { InventoryCar } from "@/lib/cars";
import { SITE } from "@/lib/constants";

export const formatNumber = (n: number) => n.toLocaleString("de-DE");

export const formatPrice = (price: number | null) =>
  price != null ? `${formatNumber(price)} €` : "Preis auf Anfrage";

/** Serverseitig renderbare Fahrzeugkarte im Stil der Startseiten-Highlights. */
export function VehicleCard({
  car,
  headingLevel = "h3",
}: {
  car: InventoryCar;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <Link
      href={car.href}
      className="group block h-full rounded-2xl overflow-hidden border border-[var(--border)] bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className="relative h-48 bg-brand-secondary/30 overflow-hidden">
        {car.image ? (
          <Image
            src={car.image}
            alt={`${car.name} ${car.meta} bei ${SITE.name} in Wuppertal`}
            fill
            className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-brand-neutral/30">
            <Zap size={40} aria-hidden="true" />
          </div>
        )}
        <span className="absolute top-3 left-3 font-body text-[10px] font-semibold tracking-wide uppercase px-2.5 py-1 rounded-full bg-white/90 text-brand-primary border border-brand-primary/20">
          {car.state}
        </span>
      </div>

      <div className="p-5">
        <Heading className="font-display text-[16px] font-bold text-brand-tertiary leading-snug">
          {car.name}{" "}
          <span className="block font-body text-[12px] font-normal text-brand-neutral mt-0.5 truncate">
            {car.meta}
          </span>
        </Heading>

        <ul className="flex flex-wrap gap-x-4 gap-y-1 mt-3 font-body text-[12px] text-brand-neutral/80">
          <li className="flex items-center gap-1">
            <Gauge size={12} className="text-brand-primary/60" aria-hidden="true" />
            {formatNumber(car.mileage)} km
          </li>
          <li className="flex items-center gap-1">
            <Calendar size={12} className="text-brand-primary/60" aria-hidden="true" />
            <span className="sr-only">Erstzulassung</span> {car.year}
          </li>
          <li className="flex items-center gap-1">
            <Fuel size={12} className="text-brand-primary/60" aria-hidden="true" />
            {car.fuel}
          </li>
          <li className="flex items-center gap-1">
            <Zap size={12} className="text-brand-primary/60" aria-hidden="true" />
            {car.ps} PS
          </li>
        </ul>

        <p className="font-display text-[20px] font-extrabold text-brand-tertiary mt-4">
          {formatPrice(car.price)}
        </p>
      </div>
    </Link>
  );
}
