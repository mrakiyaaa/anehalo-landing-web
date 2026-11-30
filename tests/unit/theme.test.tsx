import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BrandLogo } from "@/components/BrandLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { THEME_COLORS, THEME_STORAGE_KEY } from "@/theme/theme";
import { themeScript } from "@/theme/themeScript";

const root = document.documentElement;
const runThemeScript = () => new Function(themeScript)();
// Only the logo CSS leaves visible is in the accessibility tree.
const visibleLogo = () => screen.getByRole("img", { name: "Chalk" });

function renderToggleAndLogo() {
  render(
    <>
      <ThemeToggle />
      <BrandLogo height={40} />
    </>,
  );
}

beforeEach(() => {
  root.dataset.theme = "light";
});

afterEach(() => {
  vi.restoreAllMocks();
  document.head.querySelectorAll('meta[name="theme-color"]').forEach((meta) => meta.remove());
});

describe("theme toggle", () => {
  it("switches the theme and the logo, and remembers the choice", async () => {
    const user = userEvent.setup();
    renderToggleAndLogo();
    expect(visibleLogo()).toHaveAttribute("src", expect.stringContaining("darkgray"));

    await user.click(screen.getByRole("button", { name: "Switch to dark mode" }));
    expect(root).toHaveAttribute("data-theme", "dark");
    expect(visibleLogo()).toHaveAttribute("src", expect.stringContaining("blue"));
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");

    await user.click(await screen.findByRole("button", { name: "Switch to light mode" }));
    expect(root).toHaveAttribute("data-theme", "light");
    expect(visibleLogo()).toHaveAttribute("src", expect.stringContaining("darkgray"));
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
  });

  it("still switches when storage is blocked", async () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("denied", "SecurityError");
    });
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    renderToggleAndLogo();

    await userEvent.click(screen.getByRole("button", { name: "Switch to dark mode" }));
    expect(root).toHaveAttribute("data-theme", "dark");
    expect(warn).toHaveBeenCalledOnce();
  });
});

describe("pre-paint script", () => {
  it.each([null, "", "purple"])("keeps light for a saved value of %j", (saved) => {
    if (saved !== null) localStorage.setItem(THEME_STORAGE_KEY, saved);
    runThemeScript();
    expect(root).toHaveAttribute("data-theme", "light");
  });

  it("ignores a dark operating system on the first visit", () => {
    const matchMedia = vi.fn(() => ({ matches: true }));
    vi.stubGlobal("matchMedia", matchMedia);
    runThemeScript();
    expect(root).toHaveAttribute("data-theme", "light");
    expect(matchMedia).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
  });

  it("restores a saved dark theme and its browser color", () => {
    localStorage.setItem(THEME_STORAGE_KEY, "dark");
    runThemeScript();
    expect(root).toHaveAttribute("data-theme", "dark");
    expect(document.head.querySelector('meta[name="theme-color"]')).toHaveAttribute("content", THEME_COLORS.dark);
  });

  it("does not throw when storage is blocked", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("denied", "SecurityError");
    });
    vi.spyOn(console, "warn").mockImplementation(() => undefined);
    expect(runThemeScript).not.toThrow();
    expect(root).toHaveAttribute("data-theme", "light");
  });
});
