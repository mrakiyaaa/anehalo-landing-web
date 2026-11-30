import { expect, test, type Page } from "@playwright/test";

const nav = (page: Page) => page.getByRole("navigation", { name: "Main" });
const scrollToSection = (page: Page, id: string) =>
  page.evaluate((target) => document.getElementById(target)?.scrollIntoView(), id);

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("stays 16px from the top, centered and above the content after scrolling", async ({ page }) => {
  for (const scroll of [0, 2500]) {
    await page.evaluate((top) => window.scrollTo(0, top), scroll);
    const box = await nav(page).boundingBox();
    expect(box?.y).toBe(16);
    expect(Math.abs((box?.x ?? 0) * 2 + (box?.width ?? 0) - 1280)).toBeLessThanOrEqual(1);
    const onTop = await nav(page).evaluate((element) => {
      const { left, top, width, height } = element.getBoundingClientRect();
      return element.contains(document.elementFromPoint(left + width / 2, top + height / 2));
    });
    expect(onTop).toBe(true);
  }
});

test("covers none of the hero", async ({ page }) => {
  const bar = await nav(page).boundingBox();
  const logo = await page.getByRole("main").getByRole("img", { name: "Chalk", exact: true }).boundingBox();
  expect(logo?.y).toBeGreaterThan((bar?.y ?? 0) + (bar?.height ?? 0));
});

test("blurs what is behind it", async ({ page }) => {
  await expect(nav(page)).toHaveCSS("backdrop-filter", "blur(14px) saturate(1.2)");
  await expect(nav(page)).toHaveCSS("background-color", "rgba(255, 255, 255, 0.78)");
});

for (const width of [320, 375, 640]) {
  test(`shows only logo, toggle and Download at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await expect(nav(page).getByRole("link")).toHaveText(["", "Download"]);
    await expect(nav(page).getByRole("img", { name: "Chalk" })).toBeVisible();
    await expect(nav(page).getByRole("button")).toBeVisible();
    const box = await nav(page).boundingBox();
    expect(box?.width).toBeLessThanOrEqual(width - 32);
  });
}

test("shows the links just above the phone breakpoint without overflowing", async ({ page }) => {
  await page.setViewportSize({ width: 641, height: 800 });
  await expect(nav(page).getByRole("link")).toHaveText(["", "Features", "Shortcuts", "Questions", "Download"]);
  const fits = await nav(page).evaluate((element) => element.scrollWidth <= element.clientWidth);
  expect(fits).toBe(true);
});

test("highlights the section in view", async ({ page }) => {
  const current = nav(page).locator('[aria-current="true"]');
  await expect(current).toHaveCount(0);

  for (const [id, label] of [
    ["features", "Features"],
    ["shortcuts", "Shortcuts"],
    ["faq", "Questions"],
  ] as const) {
    await scrollToSection(page, id);
    await expect(current).toHaveText([label]);
    await expect(current).toHaveCSS("background-color", "rgba(127, 189, 230, 0.16)");
  }

  await scrollToSection(page, "download");
  await expect(current).toHaveCount(0);
});

test("a link jumps to its section with the heading clear of the nav, and the logo goes back up", async ({ page }) => {
  await nav(page).getByRole("link", { name: "Shortcuts" }).click();
  const bar = await nav(page).boundingBox();
  const heading = page.getByRole("heading", { name: "Keyboard first" });
  await expect(heading).toBeInViewport();
  expect((await heading.boundingBox())?.y).toBeGreaterThan((bar?.y ?? 0) + (bar?.height ?? 0));

  await nav(page).getByRole("link", { name: "Chalk", exact: true }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("has no nav transitions under reduced motion", async ({ page }) => {
  await expect(nav(page).getByRole("link", { name: "Features" })).toHaveCSS("transition-duration", "0s");
  await expect(nav(page).getByRole("button")).toHaveCSS("transition-duration", "0s");
});
