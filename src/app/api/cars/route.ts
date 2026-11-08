import { getCars, toSummary } from "@/lib/cars";

export async function GET() {
  const inventory = await getCars();
  return Response.json(
    {
      cars: inventory.cars.map(toSummary),
      total: inventory.total,
      ...(inventory.error ? { error: inventory.error } : {}),
    },
    { status: inventory.error ? 503 : 200 },
  );
}
