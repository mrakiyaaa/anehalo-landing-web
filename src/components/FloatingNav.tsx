"use client";

import { navLinks } from "@/content/navLinks";
import { useActiveSection } from "@/lib/useActiveSection";
import { BrandLogo } from "./BrandLogo";
import { DownloadLink } from "./DownloadLink";
import styles from "./FloatingNav.module.css";
import { ThemeToggle } from "./ThemeToggle";

const sectionIds = navLinks.map(({ sectionId }) => sectionId);

export function FloatingNav() {
  const activeSection = useActiveSection(sectionIds);

  return (
    <nav className={styles.nav} aria-label="Main">
      <a className={styles.brand} href="#top">
        <BrandLogo height={28} />
      </a>
      <div className={styles.links}>
        {navLinks.map(({ sectionId, label }) => (
          <a key={sectionId} href={`#${sectionId}`} aria-current={sectionId === activeSection ? "true" : undefined}>
            {label}
          </a>
        ))}
      </div>
      <span className={styles.divider} />
      <ThemeToggle />
      <DownloadLink compact />
    </nav>
  );
}
