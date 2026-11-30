"use client";

import { useCallback, useLayoutEffect, useSyncExternalStore } from "react";
import { applyTheme, DEFAULT_THEME, readActiveTheme, readSavedTheme, saveTheme, type Theme } from "./theme";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export function useTheme(): { theme: Theme; toggleTheme: () => void } {
  const theme = useSyncExternalStore(subscribe, readActiveTheme, () => DEFAULT_THEME);

  // In development, Strict Mode's remount resets <html> to its JSX attributes and drops what the head script set.
  useLayoutEffect(() => {
    const saved = readSavedTheme();
    if (saved && saved !== readActiveTheme()) applyTheme(saved);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = readActiveTheme() === "dark" ? "light" : "dark";
    applyTheme(next);
    saveTheme(next);
  }, []);

  return { theme, toggleTheme };
}
