# Local SEO & GEO – Umsetzung November 2026

Stand: 8. November 2026 · ergänzt `docs/geo-audit.md`

## 1. Ausgangslage (geprüft)

- **Unternehmen:** Autocenter Kaddoura GmbH, Friedrich-Ebert-Straße 150, 42117 Wuppertal (laut OpenStreetMap: Quartier Arrenberg, Stadtbezirk Elberfeld-West).
- **Markenbeziehung:** Laut Website-Daten, Impressum („Kraftfahrzeughändler“) und öffentlichen Händlerprofilen ein unabhängiger Gebrauchtwagenhändler mit Volvo-Schwerpunkt. Als Volvo-Vertragspartner in Wuppertal tritt öffentlich Moll Automobile (Uellendahler Str. 523) auf. **Kaddoura wird nirgends als Vertragshändler oder Servicepartner bezeichnet.**
- **Bestand:** Carcuro-API, am 8. 11. 2026 33 Fahrzeuge, alle Volvo (überwiegend Jahreswagen XC90/XC60, dazu EX40, EX30, V60). Ein älterer Cache enthielt auch einen BMW X6, der Bestand ist also nicht garantiert markenrein.
- **Nicht im Angebot belegt:** Neuwagen, Leasing, eigene Werkstatt, Herstellerservice.

## 2. Suchintentionen und Zielseiten

| Suchintention | Zielseite | Entscheidung |
|---|---|---|
| Volvo Gebrauchtwagen / Jahreswagen Wuppertal | `/fahrzeuge` | Hauptseite des Volvo-Schwerpunkts, H1 und Title dynamisch ab ≥ 80 % Volvo im Bestand |
| Modell-Longtail („Volvo XC90 T8 Jahreswagen Wuppertal“) | `/fahrzeuge/<slug>-<id>` | neue indexierbare Detailseiten mit echten Daten |
| Volvo Elektroautos / Plug-in-Hybrid Wuppertal | Abschnitt „Elektro und Plug-in-Hybrid“ auf `/fahrzeuge` | keine eigene Seite: zu wenige reine Elektrofahrzeuge (aktuell 2) |
| Volvo Probefahrt Wuppertal | Fahrzeugdetailseiten (Formular) + `/kontakt` | keine eigene Seite, wäre zu dünn |
| Autohaus / Händler Wuppertal, Anfahrt, Öffnungszeiten | `/kontakt` (neu) | Standortseite |
| Gebrauchtwagen Wuppertal allgemein | `/` | Startseite |
| Inzahlungnahme, Zulassung, Export, Garantie | `/leistungen` | bestehend |
| Volvo Neuwagen / Leasing / Werkstatt / Service & Inspektion | – | **keine Seiten**: Angebot nicht belegt; Seiten wären irreführend |
| Volvo Autohaus / Volvo Händler Wuppertal | – | Kein gezieltes Targeting, um nicht den Eindruck eines Vertragshändlers zu erwecken. Die Seite ist für „Volvo“ trotzdem über Bestand und Schwerpunkt relevant |

Stadtteile werden nur zur Standortbeschreibung genannt (Elberfeld-West/Arrenberg), es gibt keine Stadtteil- oder Nachbarstadtseiten.

## 3. Offene Fragen an den Inhaber

1. ~~Volvo-Status~~ **Entschieden (9. 11. 2026):** Das Wort „Vertragshändler“ darf auf der Website nicht vorkommen, weder bejahend noch verneinend. Die Website nennt nur den Schwerpunkt auf jungen Volvo-Jahreswagen und -Gebrauchtwagen (zentral in `SITE.brandRelation`).
2. **Hauptrufnummer für Google-Unternehmensprofil und Website:** Mobil +49 157 37015935 oder Festnetz 0202 2443611? Sie muss überall gleich sein.
3. **Google-Unternehmensprofil-URL** (Maps-Link oder Place-ID), um sie in `sameAs` und als Bewertungslink aufzunehmen.
4. **Hero-Badges belegen:** „4.5/5 Google – 320+ Bewertungen“ und „4.5/5 Mobile.de – Top Händler“. Öffentlich beobachtet wurde mobile.de mit ca. 4,5 Sternen bei 324 Bewertungen. Die Google-Werte bitte prüfen und die Zahl „379.000+ Besucher“ belegen oder entfernen.
5. **Anfahrt/Parken:** Gibt es Kundenparkplätze, und welche Haltestelle liegt am nächsten? Erst nach Bestätigung auf `/kontakt` ergänzen.
6. **Carcuro-Status 2:** Zwei Fahrzeuge haben `status = 2`. Was bedeutet das (reserviert, verkauft, in Vorbereitung)? Bis zur Klärung bekommen sie kein `InStock` im Markup.
7. **Finanzierung/Leasing:** Wird das angeboten, gegebenenfalls über welchen Partner?
8. **SMTP-Kontaktformular:** Die Server Action `sendContactEmail` ist vorhanden, aber nicht eingebunden. Sollen wir ein Formular aktivieren, und sind `SMTP_USER`/`SMTP_PASS` in Produktion gesetzt?

## 4. Externe Maßnahmen (offen, nicht per Code erledigt)

- [ ] Google-Unternehmensprofil prüfen: Name exakt „Autocenter Kaddoura“, Adresse, Pin-Position (die alten Website-Koordinaten lagen ca. 2 km daneben), Telefonnummer wie Website, Website-URL, Öffnungszeiten inkl. Feiertage.
- [ ] Primärkategorie „Gebrauchtwagenhändler“, keine Kategorie „Volvo-Händler“ ohne Vertragsstatus. Leistungen: Inzahlungnahme, Zulassungsservice, Fahrzeugexport, Online-Besichtigung.
- [ ] Aktuelle Fotos hochladen (Außenansicht, Hof, Übergabe, Team) und Produkte bzw. Beiträge zu aktuellen Fahrzeugen pflegen.
- [ ] Bing Places for Business anlegen oder prüfen (Import aus Google möglich), ebenso Apple Business Connect.
- [ ] NAP-Abgleich: mobile.de, AutoScout24 (dort existieren zwei Profile: „autocenter-kaddoura“ und „autocenter-kaddoura-gmbh“, gegebenenfalls zusammenführen), Kleinanzeigen, Das Örtliche, Gelbe Seiten, 11880, Instagram. Verwechslungsgefahr mit „Automobile Kaddoura“ (Solingen) beachten.
- [ ] Bewertungsprozess: Nach jeder Übergabe einen persönlichen Link zum Google-Profil per WhatsApp oder E-Mail senden, alle Kunden gleich behandeln, keine Anreize, kein Filtern nach erwarteter Zufriedenheit. Auf jede Bewertung sachlich antworten.
- [ ] Search Console: Property verifizieren, Sitemap `https://www.autocenter-kaddoura.de/sitemap.xml` einreichen, Indexierung der Fahrzeugseiten beobachten.
- [ ] Bing Webmaster Tools: Sitemap einreichen, gegebenenfalls IndexNow.

## 5. Messplan

Keine Ausgangswerte erfunden. Ausgangswerte werden am Tag des Deployments erfasst (Woche 0).

| Ziel | Kennzahl | Quelle | Rhythmus |
|---|---|---|---|
| Indexierung | indexierte Fahrzeug-URLs / URLs in der Sitemap | Search Console → Seiten, Sitemaps | wöchentlich in den ersten 6 Wochen |
| Lokale Sichtbarkeit | Impressionen, Klicks, Position für „volvo gebrauchtwagen wuppertal“, „volvo jahreswagen wuppertal“, „volvo xc90 jahreswagen“, „gebrauchtwagen wuppertal“, Markensuchen | Search Console → Leistung (Filter Land DE) | monatlich |
| Profil-Interaktion | Anrufe, Routenanfragen, Website-Klicks, Suchbegriffe | Google-Unternehmensprofil → Leistung | monatlich |
| Qualifizierte Anfragen | Klicks auf `tel:`, `wa.me`, Route, Formularanfragen pro Fahrzeugseite | datenschutzkonform eingerichtetes Analytics-Tool mit Einwilligung (aktuell nicht im Code vorhanden) **und** Carcuro-Lead-Statistik | monatlich |
| Abschlussqualität | Anfragen → Probefahrten → Verkäufe, Quelle erfragen („Wie haben Sie uns gefunden?“) | interne Liste / CRM | monatlich |
| KI-Sichtbarkeit | Feste Fragen (z. B. „Wo kaufe ich einen Volvo-Jahreswagen in Wuppertal?“) in ChatGPT, Gemini, Copilot und Perplexity; notieren, ob und wie korrekt das Unternehmen genannt wird | manuelles Protokoll | monatlich, als Stichprobe und nicht deterministisch |

## 6. Technische Hinweise

- Fahrzeugseiten: ISR (5 Minuten). Bei einem Ausfall der Carcuro-API wird ein Fehler geworfen, und Next.js liefert die zuletzt erfolgreich erzeugte Seite aus. So werden Fahrzeuge bei einem API-Ausfall nicht fälschlich mit 404 abgemeldet.
- Verkaufte Fahrzeuge: HTTP 404 mit `noindex`, aktuellen Alternativen und Kontaktaktionen. Sie fallen automatisch aus der Sitemap.
- Geänderter Slug bei gleicher Fahrzeug-ID: 308 auf den aktuellen Slug, das Canonical zeigt immer auf den aktuellen Slug.
- Beobachtung zu Next.js 16.3.2: Bei Seiten, die `notFound()` aufrufen, ist der Body im ausgelieferten HTML leer und wird aus dem RSC-Payload clientseitig gerendert (auch bei einer minimalen Testroute reproduzierbar). Status 404 und `noindex` sind korrekt.
- Mobile Darstellung: Alle öffentlichen Seiten wurden per Geräteemulation bei 390 px Breite auf horizontalen Überlauf geprüft (Stand: 8. 11. 2026, ohne Überlauf). Ursachen waren die Kennzahlenreihe im Hero, lange Komposita in Überschriften (Lösung: Silbentrennung unter 640 px) und eine lange URL in der Datenschutzerklärung (Lösung: Umbruch im Rechtstext-Container).
- Das Carcuro-Widget auf den Detailseiten erzeugt clientseitig zusätzlich eigenes `Car`-JSON-LD. Das serverseitige Markup ist maßgeblich.
- Google hat Vehicle-Listing-Structured-Data im September 2025 eingestellt (zuvor nur für Händler in den USA). Das `Car`/`Offer`-Markup dient daher nur dem maschinellen Verständnis (Fahrzeug, Preis, Händler, Standort) und ist keine Garantie für eine Sonderdarstellung. Quelle: https://developers.google.com/search/blog/2025/06/simplifying-search-results
