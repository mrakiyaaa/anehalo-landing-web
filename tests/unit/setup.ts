import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";
import { DEFAULT_THEME } from "@/theme/theme";

afterEach(() => {
  cleanup();
  localStorage.clear();
  document.documentElement.dataset.theme = DEFAULT_THEME;
});
