import "server-only";
import { getCars, type VehicleDetail } from "@/lib/cars";

/**
 * Liefert llms.txt-Inhalte mit dem aktuellen Bestand.
 * Die Routen sind dynamisch (wie die Sitemap), damit der Bestand nie veraltet.
 * Ist Carcuro nicht erreichbar, enthält die Antwort einen Hinweis statt der
 * Fahrzeugliste und wird nicht zwischengespeichert.
 */
export async function llmsResponse(build: (cars: VehicleDetail[]) => string): Promise<Response> {
  const { cars, error } = await getCars();
  return new Response(build(cars), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": error ? "no-store" : "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
