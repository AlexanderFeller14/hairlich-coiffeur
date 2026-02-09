export const business = {
  name: "Hairlich Coiffuresalon",
  owner: "Claudia Riesen",
  address: {
    street: "Kanalweg 9",
    postalCode: "3426",
    city: "Aefligen",
    country: "Schweiz",
  },
  phoneDisplay: "034 530 02 18",
  phoneHref: "tel:+41345300218",
  openingHoursNote: "Termine nur auf Voranmeldung",
  establishedSince: "2016",
  products: "Wella",
  website: "https://www.hairli.ch/",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1142.0027358148081!2d7.551589241379023!3d47.09602104961153!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478e2f1df443fd03%3A0xe8b0ef0f7b6f4bd0!2sHairlich+Coiffuresalon!5e0!3m2!1sde!2sch!4v1513443824552",
  serviceArea: ["Aefligen", "Region Burgdorf", "Emmental"],
};

export const services = [
  "Typengerechte Beratung",
  "Klassische Haarschnitte",
  "Trendhaarschnitte für Damen, Herren und Kinder",
  "Hochsteckfrisuren für festliche Anlässe",
  "Dauerwelle",
  "Kopfmassage mit Haartonicum",
  "Tönung",
  "Verschiedene Strähnentechniken",
  "Konfirmationsfrisuren",
];

export type PriceItem = {
  label: string;
  price: string;
};

export const prices: Record<string, PriceItem[]> = {
  Damen: [
    { label: "Waschen, schneiden, föhnen", price: "CHF 67.00" },
    { label: "Waschen, schneiden ohne föhnen", price: "CHF 59.00" },
    { label: "Nur schneiden", price: "CHF 40.00" },
    { label: "Waschen, legen oder föhnen", price: "CHF 40.00" },
    { label: "Waschen, legen langes Haar", price: "CHF 47.00" },
    { label: "Nur Dauerwelle", price: "CHF 55.00" },
    {
      label: "Waschen, schneiden, föhnen oder legen Dauerwelle",
      price: "CHF 135.00",
    },
    { label: "Einzel Strähnen", price: "CHF 15.00" },
    { label: "Strähnen Kamm oder Folie, je nach Aufwand", price: "CHF 45.00-65.00" },
    { label: "Strähnen mit Haube", price: "CHF 45.00" },
    { label: "Tönung", price: "CHF 40.00" },
    { label: "Farbe", price: "CHF 45.00" },
    { label: "Spezial Farbe", price: "CHF 55.00" },
    { label: "Pflege oder Maske", price: "CHF 5.00" },
  ],
  Herren: [
    { label: "Waschen, schneiden, föhnen", price: "CHF 40.00" },
    { label: "Schneiden mit oder ohne föhnen", price: "CHF 32.00" },
    { label: "Schnitt mit Tondeuse, ganzer Kopf", price: "CHF 20.00" },
    { label: "Lehrlinge oder Studenten", price: "CHF 28.00" },
  ],
  Mädchen: [
    { label: "Bis 3 Jahre", price: "CHF 15.00" },
    { label: "4-6 Jahre", price: "CHF 20.00" },
    { label: "1.-3. Klasse", price: "CHF 30.00" },
    { label: "4.-6. Klasse", price: "CHF 35.00" },
    { label: "7.-9. Klasse", price: "CHF 48.00" },
  ],
  Knaben: [
    { label: "Bis 6 Jahre", price: "CHF 18.00" },
    { label: "1.-9. Klasse", price: "CHF 25.00" },
  ],
};

export const faqs = [
  {
    question: "Wie buche ich einen Termin?",
    answer:
      "Termine werden ausschliesslich auf Voranmeldung vereinbart. Am schnellsten erreichen Sie den Salon telefonisch.",
  },
  {
    question: "Arbeitet Hairlich mit bestimmten Produkten?",
    answer:
      "Im Salon werden ausschliesslich Spitzenprodukte von Wella verwendet.",
  },
  {
    question: "Bietet Hairlich Services für Kinder an?",
    answer:
      "Ja. Es gibt eigene Preisstufen für Mädchen und Knaben, abgestimmt auf Alter und Schulstufe.",
  },
  {
    question: "Kann ich mich vor Farbveränderungen beraten lassen?",
    answer:
      "Ja. Die typengerechte Beratung ist ein zentraler Bestandteil jeder Behandlung.",
  },
  {
    question: "Welche Region wird bedient?",
    answer: "Der Salon befindet sich in Aefligen und betreut Kundinnen und Kunden aus der Region.",
  },
];
