"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/theme/useTheme";
import styles from "./ThemeToggle.module.css";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      className={styles.toggle}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggleTheme}
    >
      <Sun className={styles.sun} size={20} aria-hidden="true" />
      <Moon className={styles.moon} size={20} aria-hidden="true" />
    </button>
  );
}
