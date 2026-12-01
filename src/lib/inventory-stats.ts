import type { VehicleDetail } from "@/lib/cars";

/**
 * Kennzahlen aus dem aktuellen Carcuro-Bestand für Ratgeber und Vergleiche.
 * Es werden nur Werte berechnet, die im Bestand tatsächlich vorkommen.
 */
export type ModelStats = {
  model: string;
  count: number;
  priceMin: number | null;
  priceMax: number | null;
  mileageMin: number | null;
  mileageMax: number | null;
  /** Erstzulassungen als ISO-Monat (z. B. "2025-08"). */
  registrationMin: string | null;
  registrationMax: string | null;
  seats: number[];
  /** Kurzbezeichnungen der Motorisierung, z. B. "T8", "B5". */
  engines: string[];
  pluginHybrids: number;
  electric: number;
  allWheelDrive: number;
  cars: VehicleDetail[];
};

const unique = <T,>(values: T[]) => [...new Set(values)];
const min = (values: number[]) => (values.length ? Math.min(...values) : null);
const max = (values: number[]) => (values.length ? Math.max(...values) : null);

/** Liest die Volvo-Motorbezeichnung (B4, B5, D4, T6, T8 …) aus dem Fahrzeugnamen. */
export function engineCode(car: VehicleDetail): string | null {
  const match = /\b([BDT]\d)\b/.exec(car.fullName);
  return match ? match[1] : null;
}

export function isModel(car: VehicleDetail, model: string): boolean {
  return car.model.toUpperCase().replace(/\s+/g, "") === model.toUpperCase().replace(/\s+/g, "");
}

export function modelStats(cars: VehicleDetail[], model: string): ModelStats {
  const selection = cars.filter((car) => isModel(car, model));
  const prices = selection.map((car) => car.price).filter((price): price is number => typeof price === "number" && price > 0);
  const mileages = selection.map((car) => car.mileage).filter((value) => Number.isFinite(value));
  const registrations = selection
    .map((car) => car.firstRegistration)
    .filter((value): value is string => Boolean(value))
    .sort();

  return {
    model,
    count: selection.length,
    priceMin: min(prices),
    priceMax: max(prices),
    mileageMin: min(mileages),
    mileageMax: max(mileages),
    registrationMin: registrations[0] ?? null,
    registrationMax: registrations[registrations.length - 1] ?? null,
    seats: unique(selection.map((car) => car.seats).filter((value): value is number => typeof value === "number")).sort(),
    engines: unique(selection.map(engineCode).filter((value): value is string => Boolean(value))).sort(),
    pluginHybrids: selection.filter((car) => car.isPluginHybrid).length,
    electric: selection.filter((car) => car.isElectric).length,
    allWheelDrive: selection.filter((car) => /allrad|4x4|awd/i.test(`${car.drive ?? ""} ${car.fullName}`)).length,
    cars: selection,
  };
}

const euro = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const number = new Intl.NumberFormat("de-DE");

export function formatRange(from: number | null, to: number | null, format: (value: number) => string): string {
  if (from === null || to === null) return "–";
  return from === to ? format(from) : `${format(from)} – ${format(to)}`;
}

export const formatEuro = (value: number) => euro.format(value);
export const formatKm = (value: number) => `${number.format(value)} km`;

/** "2025-08" → "08/2025" */
export function formatMonth(value: string | null): string {
  if (!value) return "–";
  const [year, month] = value.split("-");
  return month ? `${month}/${year}` : year;
}

/** Stand-Datum im deutschen Format für sichtbare Hinweise. */
export function todayGerman(): string {
  return new Intl.DateTimeFormat("de-DE", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Berlin" }).format(new Date());
}
