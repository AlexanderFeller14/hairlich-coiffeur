import type { Metadata } from "next";
import { SectionHero } from "@/components/section-hero";
import { business } from "@/data/site";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Kontakt und Standort von Hairlich Coiffuresalon in Aefligen. Telefonische Voranmeldung und direkte Kontaktoptionen.",
  alternates: { canonical: "/kontakt" },
};

export default function ContactPage() {
  return (
    <>
      <SectionHero
        eyebrow="Kontakt"
        title="Termin anfragen oder direkt anrufen"
        intro="Der Salon arbeitet auf Voranmeldung. Für schnelle Terminabsprachen ist der telefonische Kontakt ideal."
      />

      <section className="mx-auto mt-10 w-full max-w-6xl px-5 md:px-8">
        <article className="lux-card rounded-3xl p-6">
          <h2 className="font-serif text-3xl">Kontaktdaten</h2>
          <ul className="mt-4 space-y-3 text-sm text-cocoa">
            <li><strong>Salon:</strong> {business.name}</li>
            <li><strong>Inhaberin:</strong> {business.owner}</li>
            <li><strong>Adresse:</strong> {business.address.street}, {business.address.postalCode} {business.address.city}</li>
            <li>
              <strong>Telefon:</strong> <a href={business.phoneHref} className="underline">{business.phoneDisplay}</a>
            </li>
            <li><strong>Öffnungszeiten:</strong> {business.openingHoursNote}</li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={business.phoneHref} className="rounded-full bg-gradient-to-r from-ink to-cocoa px-5 py-3 text-sm font-semibold text-canvas transition hover:-translate-y-0.5">Jetzt anrufen</a>
            <a
              href="https://wa.me/41345300218"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-cocoa/30 bg-white/80 px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5"
            >
              WhatsApp starten
            </a>
            <a
              href="https://www.google.com/maps/place/Hairlich+Coiffuresalon/@47.096361,7.5511667,141m"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-cocoa/30 bg-white/80 px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5"
            >
              In Google Maps öffnen
            </a>
          </div>
        </article>
      </section>

      <section className="mx-auto mt-10 w-full max-w-6xl px-5 pb-6 md:px-8">
        <h2 className="mb-3 font-serif text-2xl">Anfahrt</h2>
        <div className="overflow-hidden rounded-3xl border border-cocoa/20 shadow-card">
          <iframe
            title="Google Maps: Hairlich Coiffuresalon in Aefligen"
            src={business.mapEmbed}
            width="100%"
            height="420"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
