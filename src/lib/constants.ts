export const SITE = {
  name: "Autocenter Kaddoura",
  legalName: "Autocenter Kaddoura GmbH",
  tagline: "Qualitätsfahrzeuge in Wuppertal",
  description:
    "Seit über 25 Jahren Ihr vertrauensvoller Partner für hochwertige Jahres- und Gebrauchtwagen. Familienunternehmen mit Herz, Kompetenz und persönlichem Service.",
  url: "https://www.autocenter-kaddoura.de",
  phone: "+49 157 37015935",
  phone2: "+49 172 2812576",
  phoneLandline: "+49 (0)202 2443611",
  fax: "+49 202 2443613",
  email: "info@autocenter-kaddoura.de",
  salesEmail: "rami@autocenter-kaddoura.de",
  address: {
    street: "Friedrich-Ebert-Straße 150",
    city: "Wuppertal",
    zip: "42117",
    country: "Deutschland",
    /** Laut OpenStreetMap: Quartier Arrenberg im Stadtbezirk Elberfeld-West. */
    district: "Elberfeld-West",
    quarter: "Arrenberg",
  },
  hours: {
    weekdays: "09:00 – 18:00 Uhr",
    saturday: "09:00 – 13:00 Uhr",
    sunday: "Geschlossen",
  },
  mobileDeUrl: "https://home.mobile.de/KADDOURA#ses",
  kleinanzeigenUrl: "https://www.kleinanzeigen.de/pro/Autocenter-Kaddoura",
  /** Adressbasierter Routenlink (die früheren Koordinaten lagen ca. 2 km neben der Adresse). */
  googleMapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Autocenter%20Kaddoura%2C%20Friedrich-Ebert-Stra%C3%9Fe%20150%2C%2042117%20Wuppertal",
  /** Kartenansicht über Firmenname und Adresse. */
  googleMapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=Autocenter%20Kaddoura%2C%20Friedrich-Ebert-Stra%C3%9Fe%20150%2C%2042117%20Wuppertal",
  googleReviewsUrl:
    "https://www.google.com/search?sa=X&sca_esv=d412fff20e7449cb&q=Autocenter+Kaddoura+Rezensionen&rflfq=1&num=20&stick=H4sIAAAAAAAAAONgkxI2NjYzNTM1MLMwtTAyMTAzNDI038DI-IpR3rG0JD85Na8ktUjBOzElJb-0KFEhKLUqNa84Mz8vNW8RKyEVAEHMAQxeAAAA&rldimm=3365650685824061217&tbm=lcl&hl=de-DE&ved=2ahUKEwi-xbnio-CRAxVd2wIHHXtTARAQ9fQKegQIJxAG",
  instagram: "https://instagram.com/autocenterkaddoura",
  whatsapp: "https://wa.me/4915737015935",
  languages: ["Deutsch", "English", "العربية"],
  logo: "/Logo_neu-remove.png",
  locale: "de_DE",
  language: "de-DE",
  foundingYear: 2000,
  contentLastModified: "2026-11-08",
  /** Geokodiert über OpenStreetMap/Nominatim für Friedrich-Ebert-Straße 150, 42117 Wuppertal. */
  geo: {
    latitude: 51.25097,
    longitude: 7.1271,
  },
  /**
   * Zentrale Aussage zum Volvo-Schwerpunkt.
   * Vorgabe des Inhabers: Das Wort „Vertragshändler“ darf auf der Website nicht vorkommen.
   */
  brandRelation:
    "Das Autocenter Kaddoura ist ein familiengeführter Gebrauchtwagenhändler mit Schwerpunkt auf jungen Volvo-Jahreswagen und -Gebrauchtwagen.",
} as const;

export const IMAGES = {
  heroCar: "/1767029764837-hero-no-logo.png",
  dealership: "/ueber-uns.jpg",
  rami: "/chef.png",
  ahmad: "/chefbaba.png",
} as const;

/**
 * Web-optimierte Fassungen (≤ 1600 px, JPEG) für Sitemap, Schema.org und
 * Social-Media-Vorschauen. Diese Verweise werden nicht über next/image
 * ausgeliefert, deshalb keine Originale mit mehreren MB verwenden.
 * Erzeugt aus den Originalen in /public (siehe docs/seo-local-geo-umsetzung.md).
 */
export const SEO_IMAGES = {
  hero: "/seo/volvo-xc90-jahreswagen.jpg",
  dealership: "/seo/autocenter-kaddoura-wuppertal.jpg",
  rami: "/seo/rami-kaddoura.jpg",
  ahmad: "/seo/ahmad-kaddoura.jpg",
  gallery: ["/seo/showroom-1.jpg", "/seo/showroom-2.jpg", "/seo/showroom-3.jpg", "/seo/showroom-4.jpg", "/seo/showroom-5.jpg"],
} as const;

export const CAR_HIGHLIGHTS = [
  { src: "/1765802905938.jpeg", model: "Volvo XC40" },
  { src: "/1767029675652.jpeg", model: "Volvo V60" },
  { src: "/1767029685190.jpeg", model: "Volvo C40 Recharge" },
  { src: "/1767029697164.jpeg", model: "Volvo XC60" },
  { src: "/1767029764837.jpeg", model: "Volvo XC90" },
] as const;

export const SEO_KEYWORDS = [
  "Gebrauchtwagen Wuppertal",
  "Jahreswagen Wuppertal",
  "Auto kaufen Wuppertal",
  "Volvo Gebrauchtwagen Wuppertal",
  "Autohandel Wuppertal",
  "Autohaus Wuppertal",
  "Gebrauchtwagen Händler NRW",
] as const;


export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Über uns", href: "/ueber-uns" },
  { label: "Services", href: "/leistungen" },
  { label: "Fahrzeuge", href: "/fahrzeuge" },
  { label: "Ratgeber", href: "/wissen" },
  { label: "Bewertungen", href: "/#bewertungen" },
  { label: "FAQ", href: "/#faq" },
  { label: "Kontakt", href: "/kontakt" },
] as const;

export const STATS = [
  { end: 25, suffix: "+", label: "Jahre Erfahrung" },
  { end: 379, suffix: ".000+", label: "Besucher" },
  { end: 100, suffix: "%", label: "Familienunternehmen" },
] as const;

export const SERVICES = [
  {
    slug: "inzahlungnahme",
    icon: "car" as const,
    title: "Faire Inzahlungnahme",
    description:
      "Wir bewerten Ihr Auto transparent und bieten Ihnen einen fairen Preis. Gerne nehmen wir Ihr aktuelles Fahrzeug in Zahlung.",
  },
  {
    slug: "online-besichtigung",
    icon: "eye" as const,
    title: "Online-Besichtigung",
    description:
      "Sehen Sie Ihr Wunschfahrzeug bequem von zu Hause aus live per WhatsApp-Video in Echtzeit.",
  },
  {
    slug: "internationaler-verkauf",
    icon: "globe" as const,
    title: "Internationaler Verkauf",
    description:
      "Netto-Abrechnung, Ausfuhrdokumente und alle Formalitäten für Nicht-EU-Länder.",
  },
  {
    slug: "rundum-service",
    icon: "wrench" as const,
    title: "Rundum-Service",
    description:
      "TÜV, Inspektion, DEKRA-Gebrauchtwagencheck, Zulassung und optionale Garantie.",
  },
  {
    slug: "zulassungsdienst",
    icon: "filecheck" as const,
    title: "Zulassungsdienst",
    description:
      "Fahrzeugzulassung Deutschlandweit innerhalb von 10 Minuten",
  },
  {
    slug: "gebrauchtwagengarantie",
    icon: "shield" as const,
    title: "Gebrauchtwagengarantie",
    description:
      "Optionale Garantie für maximale Sicherheit und Komfort nach dem Kauf.",
  },
] as const;

export const TEAM = [
  {
    name: "Rami Kaddoura",
    role: "Geschäftsführer & Hauptansprechpartner",
    description:
      "Jung, engagiert und mit langjähriger Erfahrung im Autohandel verbinde ich moderne Beratung mit persönlichem Service. Als Geschäftsführer bin ich Ihr direkter Ansprechpartner für hochwertige Jahres- und Gebrauchtwagen und begleite Sie zuverlässig bei allen Fragen rund um den Fahrzeugkauf.",
    initials: "RK",
    image: IMAGES.rami,
    phone: "+49 157 37015935",
    email: "rami@autocenter-kaddoura.de",
  },
  {
    name: "Ahmad Kaddoura",
    role: "Seniorchef & Gründer",
    description:
      "Mit meiner langjährigen Erfahrung im Automobilhandel habe ich das Autocenter Kaddoura gegründet und erfolgreich aufgebaut. Auch heute begleite ich unser Familienunternehmen mit meiner Erfahrung und stehe für Qualität und Kundenzufriedenheit.",
    initials: "AK",
    image: IMAGES.ahmad,
    phone: null,
    email: null,
  },
  {
    name: "Jennifer Scholl",
    role: "Verwaltung",
    description:
      "Als Ansprechpartnerin für die Verwaltung kümmere ich mich um die Büroorganisation sowie die Bearbeitung von Kundenanfragen. Mit Sorgfalt und Zuverlässigkeit sorge ich dafür, dass im Hintergrund alles reibungslos funktioniert.",
    initials: "JS",
    image: null,
    phone: "+49 202 2443611",
    email: "info@autocenter-kaddoura.de",
  },
] as const;

export const REVIEWS = [
  {
    name: "Fabian Fromm",
    text: "Ich habe vor kurzem einen XC90 beim Autocenter Kaddoura gekauft und bin absolut begeistert. Besonders hervorheben möchte ich den Verkäufer und Eigentümer Rami – äußerst freundlich, kompetent und ehrlich.",
    time: "vor 2 Wochen",
  },
  {
    name: "Ronni Holzapfel",
    text: "So macht Autokauf Spaß. Unkompliziert, freundlich, ehrlich, zuverlässig. Herr Kaddoura hat das Fahrzeug ausführlich erklärt. Ein klares Weiterempfehlen.",
    time: "vor 1 Monat",
  },
  {
    name: "Rene Deutsch",
    text: "Von A bis Z alles bestens, vom Erstgespräch bis zur Übergabe eines wunderschönen XC90! Absolut weiterzuempfehlen.",
    time: "vor 3 Wochen",
  },
  {
    name: "Dieter Schulte",
    text: "Herr Kaddoura bietet günstige junge Volvos von guter Qualität an. Ich bin mit meinem Volvo XC60 B4 Diesel sehr zufrieden und kann Herrn Kaddoura und sein Team sehr empfehlen.",
    time: "vor 2 Monaten",
  },
  {
    name: "Mo Ghazaleh",
    text: "5 Sterne seit 10 Jahren. Schnelle Umsetzung, ehrliche Beratung von A–Z, vertrauenswürdig durch Transparenz, sehr faire Preise, engagiert.",
    time: "vor 1 Monat",
  },
  {
    name: "Dr. Hermann Teutemacher",
    text: "Seit mehr als 13 Jahren Kunde. Fairness, Zuverlässigkeit, Engagement — ich werde wohl nie mehr woanders meine Autos kaufen.",
    time: "vor 3 Monaten",
  },
  {
    name: "Sami Alkhatib",
    text: "Der gesamte Kaufablauf war äußerst professionell und angenehm. Herr Kaddoura war sehr hilfsbereit. Ich kann das Autohaus absolut weiterempfehlen.",
    time: "vor 2 Wochen",
  },
] as const;

export const FAQS = [
  {
    question: "Was ist das Autocenter Kaddoura?",
    answer:
      "Das Autocenter Kaddoura ist ein familiengeführter Gebrauchtwagenhändler in Wuppertal. Seit 2000 bietet das Autohaus geprüfte Jahres- und Gebrauchtwagen sowie persönliche Beratung rund um den Fahrzeugkauf an.",
  },
  {
    question: "Welche Fahrzeuge bietet das Autocenter Kaddoura an?",
    answer:
      "Der Schwerpunkt liegt auf jungen Volvo-Jahreswagen und -Gebrauchtwagen. Welche Fahrzeuge aktuell verfügbar sind, zeigt der Fahrzeugbestand auf der Website mit Preis, Kilometerstand und Ausstattung.",
  },
  {
    question: "Wo befindet sich das Autocenter Kaddoura?",
    answer:
      "Sie finden das Autocenter Kaddoura in der Friedrich-Ebert-Straße 150, 42117 Wuppertal (Stadtbezirk Elberfeld-West, Arrenberg). Geöffnet ist montags bis freitags von 09:00 bis 18:00 Uhr und samstags von 09:00 bis 13:00 Uhr.",
  },
  {
    question: "Welche Leistungen bietet das Autocenter Kaddoura an?",
    answer:
      "Zum Angebot gehören persönliche Fahrzeugberatung, Probefahrten, faire Inzahlungnahme, Online-Besichtigungen, Zulassungsservice, optionale Gebrauchtwagengarantie und Unterstützung beim internationalen Fahrzeugverkauf.",
  },
{
  question: "Wie schnell erhalte ich mein Fahrzeug?",
  answer:
    "Unsere Fahrzeuge sind sofort verfügbar. Nach erfolgreichem Zahlungseingang können Sie Ihr Fahrzeug in der Regel innerhalb von nur 10 Minuten mitnehmen und direkt vom Hof fahren.",
},
  {
    question: "Kann ich vor dem Kauf eine Probefahrt machen?",
    answer:
      "Ja. Vereinbaren Sie telefonisch, per WhatsApp oder über das Anfrageformular auf der jeweiligen Fahrzeugseite einen Termin. Nennen Sie dabei bitte die Fahrzeugnummer.",
  },
  {
    question: "Sind die Fahrzeuge geprüft?",
    answer:
      "Ja, alle unsere Fahrzeuge werden vor dem Verkauf sorgfältig geprüft und bei Bedarf professionell aufbereitet.",
  },
  {
    question: "Bieten Sie eine Garantie auf Gebrauchtwagen an?",
    answer:
      "Ja, wir bieten optional eine Gebrauchtwagengarantie für zusätzliche Sicherheit nach dem Kauf an.",
  },
  {
    question: "Nehmen Sie mein altes Fahrzeug in Zahlung?",
    answer:
      "Ja, wir bewerten Ihr Fahrzeug transparent und bieten Ihnen eine faire Inzahlungnahme an.",
  },
 {
  question: "Verkaufen Sie Fahrzeuge auch ins EU-Ausland oder in Drittländer?",
  answer:
    "Ja, wir verkaufen Fahrzeuge sowohl innerhalb der EU als auch in Drittländer. Exportverkäufe können unter bestimmten Voraussetzungen netto erfolgen.",
},
  {
    question: "In welchen Sprachen kann ich beraten werden?",
    answer:
      "Wir beraten Sie gerne auf Deutsch, Englisch und Arabisch.",
  },
] as const;
