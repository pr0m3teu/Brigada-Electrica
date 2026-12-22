import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", title: /Brigada Electrică/ },
  { path: "/servicii", title: /Servicii Electrice & Smart Home/ },
  { path: "/pachete-smart-home", title: /Smart Home/ },
  { path: "/contact", title: /Contact/ },
];

for (const pageInfo of pages) {
  test(`${pageInfo.path} renders its main content and shared navigation`, async ({ page }) => {
    await page.goto(pageInfo.path);
    await expect(page).toHaveTitle(pageInfo.title);
    await expect(page.locator("main h1")).toBeVisible();
    await expect(page.locator('nav[aria-label="Navigare principală"]')).toBeAttached();
    await expect(page.locator('footer')).toBeAttached();
  });
}

test("internal navigation reaches the contact form", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Contact", exact: true }).first().click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.getByRole("heading", { name: /Povestește-ne ce ai nevoie/ })).toBeVisible();
  await page.getByRole("link", { name: /Cere o ofertă/ }).first().click();
  await expect(page).toHaveURL(/\/contact#contact-form$/);
  await expect(page.locator("#name")).toBeVisible();
});

test("mobile menu opens, closes with Escape, and restores focus", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Mobile navigation behavior");
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Deschide meniul" });
  const menu = page.getByRole("dialog", { name: "Meniu principal" });
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(menu.getByRole("link", { name: "Servicii" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toBeFocused();
});

test("mobile layout has no horizontal page overflow", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Responsive width check");
  for (const { path } of pages) {
    await page.goto(path);
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content, `${path} overflows horizontally`).toBeLessThanOrEqual(dimensions.viewport);
  }
});

test("service FAQ disclosures open and close", async ({ page }) => {
  await page.goto("/servicii");
  const question = page.getByText("Cum primesc o ofertă pentru lucrare?");
  const disclosure = question.locator("xpath=..");
  await question.click();
  await expect(disclosure).toHaveAttribute("open", "");
  await expect(page.getByText(/Trimite-ne o descriere scurtă/)).toBeVisible();
  await question.click();
  await expect(disclosure).not.toHaveAttribute("open", "");
});

test("contact form explains required fields and consent", async ({ page }) => {
  await page.goto("/contact");
  await page.locator("#contact-form button[type=submit]").click();
  await expect(page.locator("#nameError")).toContainText("introduceți numele");
  await expect(page.locator("#telefonError")).toContainText("numărul de telefon");
  await expect(page.locator("#interesError")).toContainText("selectați o opțiune");
  await expect(page.locator("#gdpr-error")).toBeVisible();
  await expect(page.locator("#name")).toHaveAttribute("aria-invalid", "true");
});

test("valid contact request shows success without contacting the real form service", async ({ page }) => {
  await page.route("https://formspree.io/**", async (route) => {
    await route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
  });
  await page.goto("/contact");
  await page.locator("#name").fill("Ana Popescu");
  await page.locator("#telefon").fill("0740123456");
  await page.locator("#email").fill("ana@example.ro");
  await page.locator("#interes").selectOption("instalație electrică");
  await page.locator("#gdpr").check();
  await page.locator("#contact-form button[type=submit]").click();
  await expect(page.locator("#form-success")).toBeVisible();
  await expect(page.locator("#form-error")).toBeHidden();
  await expect(page.locator("#name")).toHaveValue("");
});
