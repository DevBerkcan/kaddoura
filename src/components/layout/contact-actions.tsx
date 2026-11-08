import { MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

const WHATSAPP_NUMBER = SITE.whatsapp.replace("https://wa.me/", "");

/** WhatsApp-Link mit vorausgefülltem Text, z. B. inklusive Fahrzeugnummer. */
export const whatsappLink = (text?: string) =>
  text
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    : SITE.whatsapp;

/**
 * Einheitliche Kontaktaktionen (Anrufen, WhatsApp, Route) als echte Links –
 * ohne JavaScript nutzbar und auf Mobilgeräten groß genug zum Antippen.
 */
export function ContactActions({
  whatsappText,
  tone = "light",
  className,
}: {
  whatsappText?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const primary =
    tone === "light"
      ? "bg-brand-primary text-white hover:bg-brand-primary-light"
      : "bg-white text-brand-primary hover:bg-white/90";
  const secondary =
    tone === "light"
      ? "border border-brand-primary text-brand-primary hover:bg-brand-primary/10"
      : "border border-white/60 text-white hover:bg-white/10";
  const base =
    "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-3 font-display text-[13px] font-bold tracking-wide transition-colors";

  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className={cn(base, primary)}>
        <Phone size={15} aria-hidden="true" /> Anrufen: {SITE.phone}
      </a>
      <a
        href={whatsappLink(whatsappText)}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(base, secondary)}
      >
        <MessageCircle size={15} aria-hidden="true" /> WhatsApp
      </a>
      <a
        href={SITE.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(base, secondary)}
      >
        <MapPin size={15} aria-hidden="true" /> Route planen
      </a>
    </div>
  );
}
