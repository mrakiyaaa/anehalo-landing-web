import { product } from "@/config/product";
import { BrandLogo } from "./BrandLogo";
import styles from "./Footer.module.css";
import { Section } from "./Section";

export function Footer() {
  return (
    <Section variant="board" as="footer" bordered="top">
      <div className={styles.footer}>
        <BrandLogo height={52} />
        <p>
          {product.tagline} · Version {product.version}
        </p>
        <p>
          Built by{" "}
          <a href={product.authorUrl} target="_blank" rel="noopener">
            {product.author}
          </a>
        </p>
      </div>
    </Section>
  );
}
