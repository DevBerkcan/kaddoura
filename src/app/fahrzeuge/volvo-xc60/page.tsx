import { ModelPageView, modelPageMetadata } from "@/components/vehicles/model-page";
import { findModelPage } from "@/lib/models";

/** Wie /fahrzeuge: Bestand höchstens alle 5 Minuten neu rendern (ISR). */
export const revalidate = 300;

const page = findModelPage("volvo-xc60");

export function generateMetadata() {
  return modelPageMetadata(page);
}

export default function Page() {
  return <ModelPageView page={page} />;
}
