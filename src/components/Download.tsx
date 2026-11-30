import Image from "next/image";
import { product } from "@/config/product";
import { downloadSteps } from "@/content/downloadSteps";
import styles from "./Download.module.css";
import { DownloadLink } from "./DownloadLink";
import { Section } from "./Section";

export function Download() {
  return (
    <Section variant="surface" id="download" labelledBy="download-title">
      <div className={styles.columns}>
        <div className={styles.offer}>
          <Image className={styles.icon} src="/brand/chalk-app-icon.webp" width={88} height={88} alt="" />
          <h2 id="download-title">Get {product.name} for Windows</h2>
          <p>
            Version {product.version} for {product.os}. Installs for your user only, no admin needed.
          </p>
          <DownloadLink />
        </div>
        <ol className={styles.steps}>
          {downloadSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
