"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { business } from "@/data/site";

const links = [
  { href: "/", label: "Start" },
  { href: "/leistungen", label: "Leistungen" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/kontakt", label: "Kontakt" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-cocoa/15 bg-[#fffcf8]/90 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 md:px-8">
        <Link href="/" className="group flex items-center gap-3" aria-label="Startseite Hairlich Coiffuresalon">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-ink to-cocoa text-lg font-semibold text-canvas transition duration-300 group-hover:rotate-12 group-hover:scale-105">
            H
          </span>
          <div>
            <p className="font-serif text-lg leading-none">{business.name}</p>
            <p className="text-sm text-cocoa">{business.owner} · {business.address.city}</p>
          </div>
        </Link>
        <div className="flex items-center gap-3">
          <nav aria-label="Hauptnavigation" className="flex flex-wrap gap-2">
          {links.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition duration-300 ${
                  active
                    ? "bg-gradient-to-r from-ink to-cocoa text-canvas shadow-md"
                    : "bg-mist/80 text-ink hover:bg-cocoa hover:text-canvas"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          </nav>
          <a
            href={business.phoneHref}
            className="hidden rounded-full border border-cocoa/20 bg-white px-4 py-2 text-xs font-semibold text-cocoa transition hover:border-cocoa hover:text-ink lg:inline-block"
          >
            {business.phoneDisplay}
          </a>
        </div>
      </div>
    </header>
  );
}
