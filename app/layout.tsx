import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Hairlich Coiffuresalon | Claudia Riesen in Aefligen",
    template: "%s | Hairlich Coiffuresalon",
  },
  description:
    "Hairlich Coiffuresalon in Aefligen: typengerechte Beratung, Damen-, Herren- und Kinderhaarschnitte, Styling und Farbe. Termine auf Voranmeldung.",
  openGraph: {
    type: "website",
    locale: "de_CH",
    siteName: "Hairlich Coiffuresalon",
    title: "Hairlich Coiffuresalon | Claudia Riesen in Aefligen",
    description:
      "Persönliche Coiffure-Leistungen mit Voranmeldung: Schnitte, Styling, Farbe und Beratung im Hairlich Coiffuresalon.",
    url: "/",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de-CH" suppressHydrationWarning>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
