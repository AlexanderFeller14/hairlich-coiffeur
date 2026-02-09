import Link from "next/link";
import { business } from "@/data/site";

export function CtaStrip() {
  return (
    <section className="mx-auto my-16 w-full max-w-6xl px-5 md:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-ink p-7 text-canvas shadow-card md:p-10">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-12 h-52 w-52 rounded-full bg-[#c88f7a]/20 blur-3xl" />
        <p className="text-sm uppercase tracking-[0.18em] text-gold">Jetzt Termin sichern</p>
        <h2 className="mt-2 font-serif text-3xl leading-tight md:text-4xl">
          Persönliche Beratung statt Standard-Schnitt.
        </h2>
        <p className="mt-4 max-w-2xl text-sm text-canvas/90 md:text-base">
          Vereinbaren Sie Ihre Behandlung direkt telefonisch oder senden Sie eine Anfrage. Der Salon arbeitet
          auf Voranmeldung, damit genügend Zeit für Ihre Wünsche bleibt.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/kontakt" className="rounded-full bg-gold px-5 py-3 text-sm font-semibold text-ink transition hover:brightness-95 hover:-translate-y-0.5">
            Kontaktanfrage senden
          </Link>
          <a href={business.phoneHref} className="rounded-full border border-canvas/35 px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:bg-canvas hover:text-ink">
            Jetzt anrufen: {business.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
