import { navLinks } from "@/content/navLinks";
import { BrandLogo } from "./BrandLogo";
import { DownloadLink } from "./DownloadLink";
import styles from "./Header.module.css";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header id="top" className={styles.header}>
      <div className={styles.bar}>
        <a className={styles.brand} href="#top">
          <BrandLogo height={40} />
        </a>
        <nav className={styles.nav} aria-label="Main">
          {navLinks.map(({ href, label }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className={styles.actions}>
          <ThemeToggle />
          <DownloadLink compact />
        </div>
      </div>
    </header>
  );
}
