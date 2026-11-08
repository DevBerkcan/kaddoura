import { toJsonLd } from "@/lib/seo-schema";

/** Rendert ein oder mehrere JSON-LD-Objekte serverseitig und XSS-sicher. */
export function JsonLd({ data }: { data: unknown | unknown[] }) {
  const items = Array.isArray(data) ? data : [data];
  return (
    <>
      {items.map((item, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: toJsonLd(item) }}
        />
      ))}
    </>
  );
}
