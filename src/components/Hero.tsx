import { product } from "@/config/product";
import { AppMock } from "./AppMock";
import { BrandLogo } from "./BrandLogo";
import { ButtonLink } from "./ButtonLink";
import { DownloadLink } from "./DownloadLink";
import styles from "./Hero.module.css";
import { Section } from "./Section";

export function Hero() {
  return (
    <Section variant="board" labelledBy="hero-title" underNav>
      <div className={styles.hero}>
        <BrandLogo height={225} highPriority />
        <h1 id="hero-title">Notes and diagrams that save themselves.</h1>
        <p className={styles.lead}>
          Press Ctrl Alt N from any app and start typing. Sketch a diagram with Ctrl Alt D. Everything stays on your PC
          as plain files.
        </p>
        <div className={styles.actions}>
          <DownloadLink />
          <ButtonLink href="#features" variant="outline">
            See what it does
          </ButtonLink>
        </div>
        <p className={styles.facts}>
          Version {product.version} · {product.os} · No account, no cloud
        </p>
        <div className={styles.screenshot}>
          <AppMock />
        </div>
      </div>
    </Section>
  );
}
