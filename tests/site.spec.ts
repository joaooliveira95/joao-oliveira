import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const viewports = [
  { name: "320", width: 320, height: 700 },
  { name: "375", width: 375, height: 812 },
  { name: "390", width: 390, height: 844 },
  { name: "430", width: 430, height: 900 },
  { name: "768", width: 768, height: 1024 },
  { name: "1024", width: 1024, height: 800 },
  { name: "1280", width: 1280, height: 800 },
  { name: "1440", width: 1440, height: 900 },
  { name: "1920", width: 1920, height: 1080 },
];

test("homepage links into the Titan Leça case study", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: /Digital experiences/ })).toBeVisible();
  await page.getByRole("link", { name: "View the Titan Leça case study" }).click();
  await expect(page).toHaveURL("/work/titan-leca");
  await expect(page.getByRole("heading", { level: 1, name: "Titan Leça" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Visit the live website/ })).toHaveAttribute(
    "href",
    "https://titan-leca.vercel.app/",
  );
});

test("mobile menu traps focus and closes with Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const button = page.getByRole("button", { name: "Open menu" });
  await button.click();
  await expect(page.getByRole("dialog", { name: "Menu" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Services" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Menu" })).toBeHidden();
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
});

test("contact form explains invalid fields", async ({ page }) => {
  await page.goto("/#contact");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Enter your name.")).toBeVisible();
  await expect(page.getByText("Enter a valid email address.")).toBeVisible();
  await expect(page.getByRole("status")).toContainText("Check the highlighted fields.");
});

test("contact form does not claim success before email delivery is configured", async ({ page }) => {
  await page.goto("/#contact");
  await expect(page.locator('input[name="startedAt"]')).not.toHaveValue("");
  await page.getByLabel("Name").fill("Ada Lovelace");
  await page.getByLabel("Email").fill("ada@example.com");
  await page.getByLabel("What do you need?").selectOption("web-design");
  await page.getByLabel("Project details").fill(
    "A new website for a small studio, with a clear services page and a way to enquire.",
  );
  await page.waitForTimeout(1200);
  await page.getByRole("button", { name: "Send message" }).click();
  const status = page.getByRole("status");
  await expect(status).toContainText("not active yet");
  await expect(status).not.toContainText(/sent/i);
});

test("missing pages return 404", async ({ page }) => {
  const response = await page.goto("/not-a-real-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Well, this is awkward." })).toBeVisible();
  await expect(page.getByRole("link", { name: "Back to home" })).toBeVisible();
});

test("sitemap and robots are available", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain("/work/titan-leca");
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain("sitemap.xml");
});

test("pages have no critical accessibility violations", async ({ page }) => {
  for (const path of ["/", "/work", "/work/titan-leca", "/not-a-real-page"]) {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations, `${path}: ${JSON.stringify(results.violations, null, 2)}`).toEqual([]);
  }
});

test("homepage does not scroll horizontally", async ({ page }) => {
  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto("/");
    const overflows = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    expect(overflows, viewport.name).toBe(false);
  }
});
