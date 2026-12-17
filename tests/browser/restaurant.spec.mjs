import { test, expect } from "@playwright/test";

test.beforeEach(async ({ context, page, baseURL }) => {
  // Intercept every tab, including the first request of an order popup.
  await context.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.origin === baseURL) return route.continue();
    if (url.hostname === "wa.me") return route.fulfill({ status: 200, body: "Local test stub" });
    return route.abort();
  });
  await page.goto("/");
});

test("Desktop navigation reaches the location section", async ({ page }) => {
  await page.locator("header nav").getByText("LOCATION").click();
  await expect(page).toHaveURL(/#location$/);
  await expect(page.locator("#location")).toBeInViewport();
});

test("Hero shortcut scrolls to the featured burgers", async ({ page }) => {
  await page.locator('#home a[href="#menu"]').click();
  await expect(page).toHaveURL(/#menu$/);
  await expect(page.getByRole("heading", { name: "FORGE CLASSIC" })).toBeInViewport();
});

test("Full menu opens with burgers and sides and closes", async ({ page }) => {
  const title = page.getByRole("heading", { name: "COMPLETE MENU" });
  await expect(title).toBeHidden();
  await page.getByRole("button", { name: /VIEW FULL MENU/ }).click();
  await expect(title).toBeVisible();
  await expect(page.locator("#menu h5")).toHaveCount(6);
  await expect(page.getByText("LOADED SMASH FRIES")).toBeVisible();
  await page.getByRole("button", { name: "Close menu modal" }).click();
  await expect(title).toBeHidden();
});

test("Spicy burger opens a locally intercepted order in a new tab", async ({ page }) => {
  const card = page.locator("#menu .group").filter({ hasText: "HOT & SPICY" });
  const popup = page.waitForEvent("popup");
  await card.getByRole("link", { name: /ORDER/ }).click();
  const tab = await popup;
  await expect(tab.locator("body")).toHaveText("Local test stub");
  const url = new URL(tab.url());
  expect(url.origin + url.pathname).toBe("https://wa.me/923063250741");
  expect(url.searchParams.getAll("text")).toEqual([expect.stringContaining("HOT & SPICY (Rs. 530)")]);
});

test.describe("Mobile", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  test("Drawer toggles and closes after selecting delivery", async ({ page }) => {
    const toggle = page.getByRole("button", { name: "Toggle Navigation Menu" });
    const delivery = page.getByRole("link", { name: "DELIVERY", exact: true });
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await toggle.tap();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(delivery).toBeVisible();
    await toggle.tap();
    await expect(delivery).toBeHidden();
    await toggle.tap();
    await delivery.tap();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(delivery).toBeHidden();
    await expect(page).toHaveURL(/#delivery$/);
    await expect(page.locator("#delivery")).toBeInViewport();
  });
});
