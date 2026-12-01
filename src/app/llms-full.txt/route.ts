import { buildLlmsFullTxt } from "@/lib/llms";
import { llmsResponse } from "@/lib/llms-response";

/** Bei jedem Abruf mit aktuellem Bestand erzeugt; Vercel-CDN hält die Antwort 5 Minuten. */
export const dynamic = "force-dynamic";

export function GET() {
  return llmsResponse(buildLlmsFullTxt);
}
