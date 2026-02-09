# Hairlich Coiffuresalon Website (Next.js + Tailwind + Playwright)

Moderne, conversion-orientierte Unternehmensseite für **Hairlich Coiffuresalon** mit App Router, CH-konformen Rechtsseiten, SEO-Setup und E2E-Tests.

## Stack
- Next.js (App Router) + TypeScript
- Tailwind CSS
- Playwright E2E

## Lokal starten
1. Abhängigkeiten installieren
```bash
npm install
```

2. Entwicklungsserver starten
```bash
npm run dev
```

3. Build prüfen
```bash
npm run build
```

4. Lint ausführen
```bash
npm run lint
```

5. E2E-Tests ausführen
```bash
npx playwright install
npm run test:e2e
```

6. HTML-Testreport öffnen
```bash
npx playwright show-report
```

## Vercel Deploy (exakter Flow)
1. Code in ein GitHub-Repository pushen.
2. In Vercel auf **New Project** klicken.
3. Das GitHub-Repository importieren.
4. Framework automatisch als **Next.js** erkennen lassen.
5. Falls benötigt, Environment Variables aus `.env.example` setzen:
   - `NEXT_PUBLIC_SITE_URL` auf die spätere Produktions-URL (z. B. `https://deine-domain.ch`)
6. Auf **Deploy** klicken.
7. Optional Domain verbinden:
   - In Vercel unter **Domains** die Wunschdomain hinzufügen.
   - DNS beim Domain-Provider setzen (meist `A`/`CNAME` gemäss Vercel-Anzeige).

## Scripts
- `npm run dev` – lokaler Dev-Server
- `npm run build` – Produktions-Build
- `npm run start` – Produktionsserver lokal
- `npm run lint` – Linting
- `npm run test:e2e` – Playwright End-to-End-Tests
