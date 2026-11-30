import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";
import { DEFAULT_THEME } from "@/theme/theme";

// jsdom has no layout, so it has no IntersectionObserver. Browser tests cover what it does.
class IdleIntersectionObserver {
  observe() {}
  disconnect() {}
}
vi.stubGlobal("IntersectionObserver", IdleIntersectionObserver);

afterEach(() => {
  cleanup();
  localStorage.clear();
  document.documentElement.dataset.theme = DEFAULT_THEME;
});
