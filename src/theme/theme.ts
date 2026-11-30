export type Theme = "light" | "dark";

export const DEFAULT_THEME: Theme = "light";
export const THEME_STORAGE_KEY = "chalk-site-theme";
export const THEME_COLORS: Record<Theme, string> = { light: "#F5F6F8", dark: "#16191C" };

export function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark";
}

export function readActiveTheme(): Theme {
  const active = document.documentElement.dataset.theme;
  return isTheme(active) ? active : DEFAULT_THEME;
}

export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
    meta.content = THEME_COLORS[theme];
  }
}

// Storage can be blocked by browser settings. The theme then simply lasts for this visit.
function warnStorageBlocked(error: unknown): void {
  if (process.env.NODE_ENV !== "production") console.warn("Theme storage is unavailable", error);
}

export function readSavedTheme(): Theme | null {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(saved) ? saved : null;
  } catch (error) {
    warnStorageBlocked(error);
    return null;
  }
}

export function saveTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    warnStorageBlocked(error);
  }
}
