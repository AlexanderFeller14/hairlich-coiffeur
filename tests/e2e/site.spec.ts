import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", titlePart: "Hairlich Coiffuresalon", h1: "Erleben Sie hairliche Momente" },
  { path: "/leistungen", titlePart: "Leistungen", h1: "Angebot für Damen, Herren und Kinder" },
  { path: "/ueber-uns", titlePart: "Über uns", h1: "Claudia Riesen" },
  { path: "/kontakt", titlePart: "Kontakt", h1: "Termin anfragen oder direkt anrufen" },
  { path: "/impressum", titlePart: "Impressum", h1: "Impressum" },
  { path: "/datenschutz", titlePart: "Datenschutz", h1: "Datenschutzerklärung" },
];

test("alle Pflichtseiten laden ohne Fehler und SEO-Basics sind vorhanden", async ({ page }) => {
  for (const item of pages) {
    const response = await page.goto(item.path, { waitUntil: "domcontentloaded" });
    expect(response?.ok()).toBeTruthy();
    await expect(page).toHaveURL(new RegExp(`${item.path === "/" ? "/$" : `${item.path}$`}`));
    await expect(page).toHaveTitle(new RegExp(item.titlePart, "i"));

    const metaDescription = page.locator('meta[name="description"]');
    await expect(metaDescription).toHaveCount(1);

    const h1s = page.locator("h1");
    await expect(h1s).toHaveCount(1);
    await expect(h1s.first()).toContainText(item.h1);
  }
});

test("navigation im header und footer funktioniert", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("banner").getByRole("link", { name: "Leistungen" }).click();
  await expect(page).toHaveURL(/\/leistungen$/);

  await page.getByRole("banner").getByRole("link", { name: "Über uns" }).click();
  await expect(page).toHaveURL(/\/ueber-uns$/);

  await page.getByRole("banner").getByRole("link", { name: "Kontakt" }).click();
  await expect(page).toHaveURL(/\/kontakt$/);

  await page.getByRole("contentinfo").getByRole("link", { name: "Impressum" }).click();
  await expect(page).toHaveURL(/\/impressum$/);

  await page.getByRole("contentinfo").getByRole("link", { name: "Datenschutz" }).click();
  await expect(page).toHaveURL(/\/datenschutz$/);
});

test("interne links erzeugen keine sichtbare 404-seite", async ({ page }) => {
  for (const item of pages) {
    const response = await page.goto(item.path, { waitUntil: "domcontentloaded" });
    expect(response?.status()).toBeLessThan(400);
    await expect(page.locator("text=404")).toHaveCount(0);
  }
});

test("kontaktseite zeigt direkte kontakt-ctas ohne formular", async ({ page }) => {
  await page.goto("/kontakt");

  await expect(page.locator("form")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Jetzt anrufen" })).toHaveAttribute("href", "tel:+41345300218");
  await expect(page.getByRole("link", { name: "WhatsApp starten" })).toHaveAttribute("href", "https://wa.me/41345300218");
  await expect(page.getByRole("link", { name: "In Google Maps öffnen" })).toBeVisible();
});

test("cta buttons funktionieren", async ({ page }) => {
  await page.goto("/");

  const callLink = page.getByRole("link", { name: /Anruf: 034 530 02 18/i }).first();
  await expect(callLink).toHaveAttribute("href", "tel:+41345300218");

  await page.getByRole("link", { name: /Termin anfragen/i }).first().click();
  await expect(page).toHaveURL(/\/kontakt$/);

  const contactCallLink = page.getByRole("link", { name: /Jetzt anrufen/i }).first();
  await expect(contactCallLink).toHaveAttribute("href", "tel:+41345300218");
});

test("basis-a11y: labels, fokussierbare elemente und alt-texte", async ({ page }) => {
  await page.goto("/kontakt");

  await page.keyboard.press("Tab");
  const activeTag = await page.evaluate(() => document.activeElement?.tagName);
  expect(["A", "BUTTON", "IFRAME"]).toContain(activeTag);

  await page.goto("/");
  const images = page.locator("img");
  const count = await images.count();
  for (let i = 0; i < count; i += 1) {
    await expect(images.nth(i)).toHaveAttribute("alt", /.+/);
  }
});
