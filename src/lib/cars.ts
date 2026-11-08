import "server-only";

/**
 * Öffentlicher Carcuro-Company-Token. Er wird ebenfalls clientseitig vom
 * Carcuro-Showroom-Widget genutzt und gewährt nur Lesezugriff auf den
 * öffentlichen Bestand.
 */
const CARCURO_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb21wYW55X2lkIjoxMTgxNSwiaWF0IjoxNzc2ODQ0ODU1LCJleHAiOjQ5MDEwNDcyNTV9.iaeWbHQSVBHeon5jYQPz4SN4u9ygqFOH__xbe6jha9w";

const INVENTORY_URL = `https://app.carcuro.com/api/inventory/public/cars?company_token=${CARCURO_TOKEN}`;

/** Bestand wird höchstens alle 5 Minuten neu geladen. */
export const INVENTORY_REVALIDATE_SECONDS = 300;

type RawCar = {
  id: number;
  status: number;
  is_reserved: number;
  number_formatted: string;
  state: string;
  car_type: string;
  name: string;
  name_short: string;
  make: string;
  model: string;
  model_meta: string;
  price: number | null;
  margin_taxation: boolean;
  mileage: number;
  power_ps: number;
  power_kw: number;
  initial_registration_formatted: string;
  fuel_type: string;
  fuel_type_key: string;
  hybrid_plugin: boolean;
  equipments: string[] | null;
  images: string[] | null;
  color_name: string | null;
  interior: string | null;
  warranty_duration: number | string | null;
  drive_type: string | null;
  gear_type: string | null;
  gears: number | null;
  doors: number | null;
  seats: number | null;
  previous_owner: number | null;
  accident_free: number | null;
  description: string | null;
  consumptions: { emission_class?: string | null } | null;
  public_car_link: string;
};

/** Kompakte Darstellung für Listen und Karten. */
export type InventoryCar = {
  id: number;
  name: string;
  meta: string;
  price: number | null;
  mileage: number;
  year: string;
  fuel: string;
  ps: number;
  state: string;
  image: string | null;
  href: string;
};

/** Vollständige Fahrzeugdaten für Detailseiten. */
export type VehicleDetail = InventoryCar & {
  slug: string;
  fullName: string;
  make: string;
  model: string;
  number: string;
  bodyType: string;
  fuelKey: string;
  isPluginHybrid: boolean;
  isElectric: boolean;
  kw: number;
  /** Erstzulassung als ISO-Monat, z. B. "2025-08". */
  firstRegistration: string | null;
  marginTaxation: boolean;
  /** `true` nur, wenn Carcuro das Fahrzeug als aktiv und nicht reserviert meldet. */
  confirmedAvailable: boolean;
  images: string[];
  equipment: string[];
  color: string | null;
  interior: string | null;
  warranty: string | null;
  drive: string | null;
  transmission: string | null;
  gears: number | null;
  doors: number | null;
  seats: number | null;
  previousOwners: number | null;
  accidentFree: boolean | null;
  emissionClass: string | null;
  description: string;
};

export type InventoryResponse = {
  cars: VehicleDetail[];
  total: number;
  error?: string;
};

function slugFromLink(link: string, fallbackName: string, id: number): string {
  try {
    const segment = new URL(link).pathname.split("/").filter(Boolean).pop();
    if (segment && segment.endsWith(`-${id}`)) return segment;
  } catch {
    // ungültiger Link: Fallback unten
  }
  const base = fallbackName
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${base}-${id}`;
}

function toIsoMonth(formatted: string): string | null {
  const match = /^(\d{2})\/(\d{4})$/.exec(formatted ?? "");
  return match ? `${match[2]}-${match[1]}` : null;
}

function normalize(car: RawCar): VehicleDetail {
  const slug = slugFromLink(car.public_car_link, car.name, car.id);
  const images = (car.images ?? []).filter(Boolean);
  const warranty =
    typeof car.warranty_duration === "string" && car.warranty_duration.trim()
      ? car.warranty_duration.trim()
      : null;

  return {
    id: car.id,
    slug,
    href: `/fahrzeuge/${slug}`,
    name: car.name_short,
    fullName: car.name,
    make: car.make,
    model: car.model,
    meta: car.model_meta,
    number: car.number_formatted,
    state: car.state,
    bodyType: car.car_type,
    price: car.price,
    marginTaxation: Boolean(car.margin_taxation),
    mileage: car.mileage,
    year: car.initial_registration_formatted,
    firstRegistration: toIsoMonth(car.initial_registration_formatted),
    fuel: car.fuel_type,
    fuelKey: car.fuel_type_key,
    isPluginHybrid: Boolean(car.hybrid_plugin),
    isElectric: car.fuel_type_key === "electric",
    ps: car.power_ps,
    kw: car.power_kw,
    confirmedAvailable: car.status === 0 && !car.is_reserved,
    image: images[0] ?? null,
    images,
    equipment: car.equipments ?? [],
    color: car.color_name || null,
    interior: car.interior || null,
    warranty,
    drive: car.drive_type || null,
    transmission: car.gear_type || null,
    gears: car.gears ?? null,
    doors: car.doors ?? null,
    seats: car.seats ?? null,
    previousOwners: car.previous_owner ?? null,
    accidentFree: car.accident_free == null ? null : car.accident_free === 1,
    emissionClass: car.consumptions?.emission_class ?? null,
    description: car.description ?? "",
  };
}

export async function getCars(): Promise<InventoryResponse> {
  try {
    const response = await fetch(INVENTORY_URL, {
      next: { revalidate: INVENTORY_REVALIDATE_SECONDS },
    });

    if (!response.ok) {
      return { cars: [], total: 0, error: "Upstream error" };
    }

    const { cars }: { cars: RawCar[] } = await response.json();
    const normalizedCars = (cars ?? []).map(normalize);

    return { cars: normalizedCars, total: normalizedCars.length };
  } catch {
    return {
      cars: [],
      total: 0,
      error: "Inventory temporarily unavailable",
    };
  }
}

/** Reduziert ein Fahrzeug auf die Felder, die Karten und die Client-API benötigen. */
export function toSummary(car: VehicleDetail): InventoryCar {
  return {
    id: car.id,
    name: car.name,
    meta: car.meta,
    price: car.price,
    mileage: car.mileage,
    year: car.year,
    fuel: car.fuel,
    ps: car.ps,
    state: car.state,
    image: car.image,
    href: car.href,
  };
}

/** Liest die Fahrzeug-ID aus einem Slug wie `volvo-xc60-…-94375`. */
export function idFromSlug(slug: string): number | null {
  const match = /-(\d+)$/.exec(slug);
  return match ? Number(match[1]) : null;
}
