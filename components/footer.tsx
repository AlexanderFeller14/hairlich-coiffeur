import Link from "next/link";
import { business } from "@/data/site";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="mt-20 border-t border-cocoa/20 bg-gradient-to-b from-[#eadfce] to-[#deccb6]">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-10 md:grid-cols-3 md:px-8">
        <div className="rounded-2xl bg-white/40 p-4 backdrop-blur-sm">
          <h2 className="font-serif text-2xl">{business.name}</h2>
          <p className="mt-2 text-sm leading-relaxed text-cocoa">
            {business.owner}
            <br />
            {business.address.street}
            <br />
            {business.address.postalCode} {business.address.city}
          </p>
        </div>
        <div className="rounded-2xl bg-white/30 p-4 backdrop-blur-sm">
          <h2 className="font-semibold uppercase tracking-[0.08em] text-cocoa">Kontakt</h2>
          <ul className="mt-2 space-y-2 text-sm text-cocoa">
            <li>
              Telefon: <a href={business.phoneHref} className="underline">{business.phoneDisplay}</a>
            </li>
            <li>Öffnungszeiten: {business.openingHoursNote}</li>
          </ul>
        </div>
        <div className="rounded-2xl bg-white/30 p-4 backdrop-blur-sm">
          <h2 className="font-semibold uppercase tracking-[0.08em] text-cocoa">Rechtliches</h2>
          <ul className="mt-2 space-y-2 text-sm text-cocoa">
            <li><Link href="/impressum" className="underline">Impressum</Link></li>
            <li><Link href="/datenschutz" className="underline">Datenschutz</Link></li>
            <li><Link href="/kontakt" className="underline">Kontaktseite</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cocoa/20 px-5 py-4 text-center text-xs text-cocoa md:px-8">
        © {year} {business.name}. Alle Rechte vorbehalten.
      </div>
    </footer>
  );
}
