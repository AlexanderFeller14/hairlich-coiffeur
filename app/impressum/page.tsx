import type { Metadata } from "next";
import { SectionHero } from "@/components/section-hero";
import { business } from "@/data/site";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum von Hairlich Coiffuresalon gemäss Schweizer Anforderungen.",
  alternates: { canonical: "/impressum" },
};

export default function ImpressumPage() {
  return (
    <>
      <SectionHero
        eyebrow="Rechtliches"
        title="Impressum"
        intro="Anbieterkennzeichnung für den Webauftritt von Hairlich Coiffuresalon."
      />

      <section className="mx-auto mt-10 w-full max-w-4xl px-5 md:px-8">
        <article className="space-y-6 rounded-3xl border border-cocoa/20 bg-white p-6 shadow-soft">
          <section>
            <h2 className="font-serif text-2xl">Verantwortliche Anbieterin</h2>
            <p className="mt-2 text-sm leading-relaxed text-cocoa">
              {business.name}
              <br />
              Inhaberin: {business.owner}
              <br />
              {business.address.street}
              <br />
              {business.address.postalCode} {business.address.city}
              <br />
              Schweiz
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl">Kontakt</h2>
            <p className="mt-2 text-sm leading-relaxed text-cocoa">
              Telefon: {business.phoneDisplay}
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl">Haftungsausschluss</h2>
            <p className="mt-2 text-sm leading-relaxed text-cocoa">
              Die Inhalte dieser Website wurden mit angemessener Sorgfalt erstellt. Für Richtigkeit,
              Vollständigkeit und Aktualität wird jedoch keine Gewähr übernommen. Für Inhalte externer Links sind
              ausschliesslich deren Betreiber verantwortlich.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl">Urheberrechte</h2>
            <p className="mt-2 text-sm leading-relaxed text-cocoa">
              Inhalte und Werke auf dieser Website unterliegen dem schweizerischen Urheberrecht. Jede Verwendung
              ausserhalb der gesetzlichen Schranken bedarf der vorgängigen schriftlichen Zustimmung.
            </p>
          </section>
        </article>
      </section>
    </>
  );
}
