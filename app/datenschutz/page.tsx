import type { Metadata } from "next";
import { SectionHero } from "@/components/section-hero";
import { business } from "@/data/site";

export const metadata: Metadata = {
  title: "Datenschutz",
  description: "Datenschutzerklärung nach revidiertem Schweizer Datenschutzgesetz (revDSG).",
  alternates: { canonical: "/datenschutz" },
};

export default function PrivacyPage() {
  return (
    <>
      <SectionHero
        eyebrow="Rechtliches"
        title="Datenschutzerklärung"
        intro="Diese Datenschutzerklärung informiert über die Bearbeitung personenbezogener Daten gemäss revDSG."
      />

      <section className="mx-auto mt-10 w-full max-w-4xl px-5 md:px-8">
        <article className="space-y-6 rounded-3xl border border-cocoa/20 bg-white p-6 shadow-soft">
          <section>
            <h2 className="font-serif text-2xl">1. Verantwortliche Stelle</h2>
            <p className="mt-2 text-sm leading-relaxed text-cocoa">
              Verantwortlich für die Datenbearbeitung auf dieser Website ist:
              <br />
              {business.name}, {business.owner}
              <br />
              {business.address.street}, {business.address.postalCode} {business.address.city}, Schweiz
              <br />
              Telefon: {business.phoneDisplay}
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl">2. Bearbeitete Daten</h2>
            <p className="mt-2 text-sm leading-relaxed text-cocoa">
              Beim Besuch der Website können technische Daten (z. B. IP-Adresse, Zeitpunkt, Browserinformationen)
              in Server-Logs verarbeitet werden. Bei direkter Kontaktaufnahme (z. B. Telefon) werden
              die von Ihnen übermittelten Daten zur Kommunikation verarbeitet.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl">3. Zweck und Rechtsgrundlage</h2>
            <p className="mt-2 text-sm leading-relaxed text-cocoa">
              Die Datenbearbeitung erfolgt zur Bereitstellung der Website, zur Kommunikation mit Interessentinnen
              und Interessenten sowie zur Terminabstimmung. Die Bearbeitung erfolgt im Rahmen der gesetzlichen
              Grundlagen des schweizerischen Datenschutzrechts (revDSG).
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl">4. Externe Dienste</h2>
            <p className="mt-2 text-sm leading-relaxed text-cocoa">
              Auf der Kontaktseite wird eine Google-Maps-Einbettung genutzt. Beim Laden dieser Karte können Daten
              an Google übermittelt werden. Es gelten die Datenschutzbestimmungen von Google.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl">5. Aufbewahrung und Sicherheit</h2>
            <p className="mt-2 text-sm leading-relaxed text-cocoa">
              Personenbezogene Daten werden nur so lange aufbewahrt, wie es für den Zweck erforderlich ist oder
              gesetzliche Pflichten dies vorsehen. Es werden angemessene technische und organisatorische Massnahmen
              zum Schutz der Daten umgesetzt.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl">6. Rechte betroffener Personen</h2>
            <p className="mt-2 text-sm leading-relaxed text-cocoa">
              Sie haben im Rahmen des revDSG insbesondere das Recht auf Auskunft, Berichtigung und Löschung Ihrer
              Daten sowie das Recht, eine erteilte Einwilligung zu widerrufen, sofern eine solche vorliegt.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl">7. Aktualisierung</h2>
            <p className="mt-2 text-sm leading-relaxed text-cocoa">
              Diese Datenschutzerklärung kann bei Bedarf angepasst werden. Es gilt die jeweils auf dieser Website
              veröffentlichte Version.
            </p>
          </section>
        </article>
      </section>
    </>
  );
}
