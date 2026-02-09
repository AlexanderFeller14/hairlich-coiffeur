import type { Metadata } from "next";
import { CtaStrip } from "@/components/cta-strip";
import { SectionHero } from "@/components/section-hero";
import { prices, services } from "@/data/site";

export const metadata: Metadata = {
  title: "Leistungen",
  description:
    "Leistungsübersicht von Hairlich Coiffuresalon: Beratung, Schnitte, Hochsteckfrisuren, Dauerwelle, Tönung, Strähnen und transparente Preisstruktur.",
  alternates: { canonical: "/leistungen" },
};

export default function LeistungenPage() {
  return (
    <>
      <SectionHero
        eyebrow="Dienstleistungen"
        title="Angebot für Damen, Herren und Kinder"
        intro="Das Angebot basiert auf den bestehenden Salonleistungen: von klassischem Haarschnitt bis Farbtechnik, inklusive Beratung und Event-Styling."
      />

      <section className="mx-auto mt-10 w-full max-w-6xl px-5 md:px-8">
        <h2 className="font-serif text-3xl">Leistungsportfolio</h2>
        <ul className="mt-5 grid gap-3 md:grid-cols-2">
          {services.map((service) => (
            <li key={service} className="lux-card rounded-2xl px-4 py-3 text-sm">
              {service}
            </li>
          ))}
        </ul>
      </section>

      <section id="preise" className="mx-auto mt-14 w-full max-w-6xl px-5 md:px-8">
        <h2 className="font-serif text-3xl">Preise</h2>
        <p className="mt-2 text-sm text-cocoa">Alle Preisangaben in CHF.</p>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {Object.entries(prices).map(([group, items]) => (
            <article key={group} className="lux-card rounded-3xl p-6">
              <h3 className="font-serif text-2xl">{group}</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {items.map((item) => (
                  <li key={`${group}-${item.label}`} className="flex items-start justify-between gap-4 border-b border-cocoa/10 pb-2">
                    <span>{item.label}</span>
                    <span className="font-semibold text-cocoa">{item.price}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <CtaStrip />
    </>
  );
}
