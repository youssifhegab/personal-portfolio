import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { getContent } from "@/content";
import { DIRECTIONS, LOCALES } from "@/content/locales";
import { LINKS } from "@/lib/site";

const WIDE = { width: 1280, height: 900 };
const NARROW = { width: 320, height: 700 };
const LIGHT_PAPER = "rgb(242, 245, 247)";
const DARK_PAPER = "rgb(17, 26, 34)";

test("the root address opens the English page", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/en$/);
});

test("an unknown language is not found", async ({ request }) => {
  expect((await request.get("/fr")).status()).toBe(404);
});

test("the résumé is served as a PDF", async ({ request }) => {
  const response = await request.get(LINKS.resume);
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");
});

for (const locale of LOCALES) {
  const content = getContent(locale);

  test.describe(locale, () => {
    test.describe("without JavaScript", () => {
      test.use({ javaScriptEnabled: false });

      test("shows the content in the right direction", async ({ page }) => {
        await page.goto(`/${locale}`);
        await expect(page.locator("html")).toHaveAttribute("lang", locale);
        await expect(page.locator("html")).toHaveAttribute("dir", DIRECTIONS[locale]);
        await expect(
          page.getByRole("heading", { level: 1, name: content.intro.heading }),
        ).toBeVisible();
        for (const study of content.work.studies) {
          await expect(page.getByRole("heading", { name: study.title })).toBeVisible();
        }
      });
    });

    for (const { viewport, colorScheme } of [
      { viewport: WIDE, colorScheme: "light" },
      { viewport: WIDE, colorScheme: "dark" },
      { viewport: NARROW, colorScheme: "light" },
      { viewport: NARROW, colorScheme: "dark" },
    ] as const) {
      test(`is accessible and fits at ${viewport.width}px in ${colorScheme} mode`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.emulateMedia({ colorScheme });
        await page.goto(`/${locale}`);
        expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
        const scrolls = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
        );
        expect(scrolls).toBe(false);
      });
    }

    test("the photo sits on the side the language ends on", async ({ page }) => {
      await page.setViewportSize(WIDE);
      await page.goto(`/${locale}`);
      const heading = await page.getByRole("heading", { level: 1 }).boundingBox();
      const photo = await page.getByRole("img", { name: content.intro.photoAlt }).boundingBox();
      if (!heading || !photo) throw new Error("The heading or the photo is not rendered");
      const photoIsOnTheLeft = photo.x < heading.x;
      expect(photoIsOnTheLeft).toBe(DIRECTIONS[locale] === "rtl");
    });

    test("the theme switch overrides the system and is remembered", async ({ page }) => {
      const body = page.locator("body");
      await page.emulateMedia({ colorScheme: "light" });
      await page.goto(`/${locale}`);
      await expect(body).toHaveCSS("background-color", LIGHT_PAPER);

      await page.getByRole("button", { name: content.themeLabel }).click();
      await expect(body).toHaveCSS("background-color", DARK_PAPER);
      await page.reload();
      await expect(body).toHaveCSS("background-color", DARK_PAPER);

      await page.getByRole("button", { name: content.themeLabel }).click();
      await expect(body).toHaveCSS("background-color", LIGHT_PAPER);
    });

    test("menu and language links lead somewhere", async ({ page }) => {
      await page.goto(`/${locale}`);
      const menu = page.getByRole("navigation", { name: content.nav.label });
      for (const link of await menu.getByRole("link").all()) {
        await expect(page.locator(`${await link.getAttribute("href")}`)).toHaveCount(1);
      }
      await page.getByRole("link", { name: content.otherLanguage }).click();
      await expect(page.locator("html")).toHaveAttribute("lang", locale === "en" ? "ar" : "en");
    });
  });
}
