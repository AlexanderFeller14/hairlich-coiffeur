import type { Metadata } from "next";
import Image from "next/image";
import { CtaStrip } from "@/components/cta-strip";
import { SectionHero } from "@/components/section-hero";
import { business } from "@/data/site";

export const metadata: Metadata = {
  title: "Über uns",
  description:
    "Über Claudia Riesen und die Geschichte von Hairlich Coiffuresalon: Fachausbildung 1997, internationale Produkterfahrung und Selbstständigkeit seit 2016.",
  alternates: { canonical: "/ueber-uns" },
};

export default function AboutPage() {
  return (
    <>
      <SectionHero
        eyebrow="Über mich"
        title="Claudia Riesen"
        intro="Nach dem erfolgreichen Abschluss der Ausbildung mit eidgenössischem Fähigkeitsausweis im Jahr 1997 sammelte Claudia Riesen breite Praxis- und Führungserfahrung, bevor sie 2016 ihren eigenen Salon eröffnete."
      />

      <section className="mx-auto mt-10 w-full max-w-6xl px-5 md:px-8">
        <article className="lux-card rounded-3xl p-6 md:p-8">
          <Image
            src="/claudia-riesen.jpg"
            alt="Claudia Riesen im Hairlich Coiffuresalon"
            width={650}
            height={369}
            className="mb-6 w-full rounded-2xl border border-cocoa/10 object-cover"
          />
          <h2 className="font-serif text-3xl">Beruflicher Weg</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-cocoa">
            <li>Ausbildung mit eidgenössischem Fähigkeitsausweis (Abschluss 1997).</li>
            <li>Stationen bei Coiffure Dante (Zollikofen) und Coiffure Riedo (Schmitten).</li>
            <li>
              Tätigkeit bei Cosmital SA (Tochterfirma der Wella AG) in Marly inklusive Leitungsfunktion eines
              Salons mit drei Mitarbeiterinnen.
            </li>
            <li>Seit 2016 selbständig mit dem eigenen Salon {business.name}.</li>
          </ul>

          <div className="mt-8 border-t border-cocoa/15 pt-6">
            <h3 className="font-serif text-3xl">Salonfokus</h3>
            <p className="mt-4 text-sm leading-relaxed text-cocoa">
              Persönliche Beratung, klare Schnittführung, alltagstaugliche Stylings und saubere Farbresultate.
              Für die Pflege werden ausschliesslich Produkte von {business.products} eingesetzt.
            </p>
            <p className="mt-4 text-sm text-cocoa">
              Standort: {business.address.street}, {business.address.postalCode} {business.address.city}
            </p>
          </div>
        </article>
      </section>

      <CtaStrip />
    </>
  );
}
