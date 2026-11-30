import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const html = (page: Page) => page.locator("html");
const toggle = (page: Page) => page.getByRole("button", { name: /Switch to (light|dark) mode/ });

async function openIn(page: Page, theme: "light" | "dark") {
  await page.goto("/");
  if (theme === "dark") await toggle(page).click();
  await expect(html(page)).toHaveAttribute("data-theme", theme);
}

test("starts light on a dark system, then remembers dark, without console errors", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error" || message.type() === "warning") problems.push(message.text());
  });
  page.on("pageerror", (error) => problems.push(error.message));
  await page.emulateMedia({ colorScheme: "dark" });

  await page.goto("/");
  await expect(html(page)).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(html(page)).toHaveAttribute("data-theme", "dark");
  await expect(page.locator('meta[name="theme-color"]').first()).toHaveAttribute("content", "#16191C");

  await page.reload();
  await expect(html(page)).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("button", { name: "Switch to light mode" })).toBeVisible();
  await expect(page.locator('meta[name="theme-color"]').first()).toHaveAttribute("content", "#16191C");
  expect(problems).toEqual([]);
});

test("applies a saved dark theme before the page is first painted", async ({ page }) => {
  await openIn(page, "dark");
  await page.addInitScript(() => {
    const painted: string[] = [];
    Object.assign(window, { painted });
    new PerformanceObserver(() => undefined).observe({ type: "paint", buffered: true });
    const record = () => {
      if (document.body) painted.push(getComputedStyle(document.body).backgroundColor);
      if (painted.length < 5) requestAnimationFrame(record);
    };
    requestAnimationFrame(record);
  });
  await page.reload();
  await expect
    .poll(() => page.evaluate(() => (window as unknown as { painted: string[] }).painted.length))
    .toBeGreaterThanOrEqual(5);
  const painted = await page.evaluate(() => (window as unknown as { painted: string[] }).painted);
  expect(new Set(painted)).toEqual(new Set(["rgb(22, 25, 28)"]));
});

for (const theme of ["light", "dark"] as const) {
  test(`shows and downloads only the ${theme} logo`, async ({ page }) => {
    const logos = new Set<string>();
    // A fresh visit: on reload, Chromium takes lazy images it already has from memory, even hidden ones.
    await page.addInitScript((saved) => localStorage.setItem("chalk-site-theme", saved), theme);
    page.on("request", (request) => {
      const name = /chalk-logo-(\w+)-/.exec(request.url())?.[1];
      if (name) logos.add(name);
    });
    await page.goto("/");
    await page.getByRole("contentinfo").scrollIntoViewIfNeeded();
    await page.waitForLoadState("networkidle");
    expect([...logos]).toEqual([theme === "dark" ? "blue" : "darkgray"]);
    await expect(page.getByRole("img", { name: "Chalk", exact: true })).toHaveCount(3);
  });

  for (const width of [360, 1280]) {
    test(`is accessible and fits at ${width}px in ${theme}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await openIn(page, theme);
      await page.locator("details").evaluateAll((all) => all.forEach((details) => details.setAttribute("open", "")));
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);

      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map(({ html }) => html).join(" ")}`)).toEqual([]);
    });
  }

  test(`every control is reachable by keyboard with a visible focus ring in ${theme}`, async ({ page }) => {
    await openIn(page, theme);
    await page.reload();
    const expected = await page.locator("a, button, summary").count();
    const focused: string[] = [];
    for (let index = 0; index < expected; index++) {
      await page.keyboard.press("Tab");
      const outline = await page.evaluate(() => {
        const active = document.activeElement;
        return active ? `${active.tagName} ${getComputedStyle(active).outlineStyle}` : "none";
      });
      focused.push(outline);
    }
    expect(focused.filter((entry) => !/^(A|BUTTON|SUMMARY) solid$/.test(entry))).toEqual([]);
  });
}

test("the skip link moves focus to the main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
});

test("has the new title, icons and social card", async ({ page, request }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Chalk – Notes & Diagrams");
  for (const selector of ['link[rel="icon"]', 'link[rel="apple-touch-icon"]']) {
    for (const link of await page.locator(selector).all()) {
      const href = await link.getAttribute("href");
      expect((await request.get(href ?? "")).headers()["content-type"]).toContain("image/");
    }
  }
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/og\.png$/);
});
