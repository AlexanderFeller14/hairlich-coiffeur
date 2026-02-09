import Link from "next/link";
import Script from "next/script";
import Image from "next/image";
import { CtaStrip } from "@/components/cta-strip";
import { SectionHero } from "@/components/section-hero";
import { business, services } from "@/data/site";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: business.name,
    description:
      "Coiffuresalon in Aefligen mit typengerechter Beratung, Schnitt- und Farbservices für Damen, Herren und Kinder.",
    telephone: "+41 34 530 02 18",
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      postalCode: business.address.postalCode,
      addressLocality: business.address.city,
      addressCountry: "CH",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        description: business.openingHoursNote,
      },
    ],
    areaServed: business.serviceArea,
    founder: business.owner,
    url: business.website,
  };

  return (
    <>
      <SectionHero
        eyebrow="Hairlich Coiffuresalon in Aefligen"
        title="Erleben Sie hairliche Momente mit persönlicher Beratung"
        intro="Seit 2016 führt Claudia Riesen ihren eigenen Salon in Aefligen. Jede Behandlung basiert auf typengerechter Beratung, klarer Handwerksqualität und Produkten von Wella."
        actions={
          <div className="flex flex-wrap gap-3">
            <Link href="/kontakt" className="rounded-full bg-gradient-to-r from-ink to-cocoa px-5 py-3 text-sm font-semibold text-canvas transition hover:-translate-y-0.5">
              Termin anfragen
            </Link>
            <a href={business.phoneHref} className="rounded-full border border-cocoa/30 bg-white/80 px-5 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-mist">
              Anruf: {business.phoneDisplay}
            </a>
          </div>
        }
      />

      <section className="mx-auto mt-10 w-full max-w-6xl px-5 md:px-8">
        <Image
          src="/salon-illustration.svg"
          alt="Illustration eines hellen Coiffure-Salons mit Fokus auf Beratung und Styling"
          width={1200}
          height={720}
          className="mb-6 w-full rounded-3xl border border-cocoa/20 bg-white/80 p-2 shadow-card"
          priority
        />
        <div className="grid gap-5 md:grid-cols-3">
          <article className="animate-rise lux-card rounded-3xl p-6">
            <h2 className="font-serif text-2xl">Leistungen</h2>
            <p className="mt-3 text-sm text-cocoa">Von klassischem Schnitt bis Hochsteckfrisur und Farbservices.</p>
            <Link href="/leistungen" className="mt-4 inline-block text-sm font-semibold underline">Alle Leistungen ansehen</Link>
          </article>
          <article className="animate-rise lux-card rounded-3xl p-6 [animation-delay:120ms]">
            <h2 className="font-serif text-2xl">Preise</h2>
            <p className="mt-3 text-sm text-cocoa">Transparente Preisstruktur für Damen, Herren und Kinder.</p>
            <Link href="/leistungen#preise" className="mt-4 inline-block text-sm font-semibold underline">Preisübersicht öffnen</Link>
          </article>
          <article className="animate-rise lux-card rounded-3xl p-6 [animation-delay:220ms]">
            <h2 className="font-serif text-2xl">Standort</h2>
            <p className="mt-3 text-sm text-cocoa">Kanalweg 9 in 3426 Aefligen. Termine auf Voranmeldung.</p>
            <Link href="/kontakt" className="mt-4 inline-block text-sm font-semibold underline">Route & Kontakt</Link>
          </article>
        </div>
      </section>

      <section className="mx-auto mt-14 w-full max-w-6xl px-5 md:px-8">
        <div className="section-shell">
          <div className="lux-card rounded-3xl p-8 md:p-10">
            <h2 className="font-serif text-3xl md:text-4xl">Was Kundinnen und Kunden erwartet</h2>
            <ul className="mt-5 grid gap-3 md:grid-cols-2">
              {services.slice(0, 8).map((service) => (
                <li key={service} className="rounded-2xl border border-cocoa/15 bg-white/80 px-4 py-3 text-sm">
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaStrip />

      <Script id="local-business-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
