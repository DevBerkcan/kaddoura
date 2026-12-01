import "server-only";
import { getCars, type VehicleDetail } from "@/lib/cars";

/**
 * Bestand für ISR-Seiten, die nicht ohne Fahrzeugdaten veraltet werden dürfen.
 *
 * Ist Carcuro bei einer Neuerzeugung nicht erreichbar, wird ein Fehler geworfen:
 * Next.js liefert dann die zuletzt erfolgreich erzeugte Fassung weiter aus und
 * versucht es beim nächsten Abruf erneut. Nur im Build ohne Bestand wird eine
 * leere Liste zurückgegeben, damit der Build nicht scheitert.
 */
export async function getCarsKeepingLastGood(): Promise<VehicleDetail[]> {
  const { cars, error } = await getCars();
  if (error && process.env.NEXT_PHASE !== "phase-production-build") {
    throw new Error(`Fahrzeugbestand nicht verfügbar: ${error}`);
  }
  return cars;
}
