import Image from "next/image";
import { product } from "@/config/product";
import styles from "./BrandLogo.module.css";

const ASPECT_RATIO = 982 / 504;

type BrandLogoProps = { height: number; highPriority?: boolean };

/**
 * The lettering for the active theme. CSS picks it from data-theme rather than React state, so the right one shows
 * before hydration. Lazy loading keeps the hidden one from downloading, so neither may be preloaded or eager.
 */
export function BrandLogo({ height, highPriority = false }: BrandLogoProps) {
  const size = { width: Math.round(height * ASPECT_RATIO), height };
  const fetchPriority = highPriority ? "high" : "auto";

  return (
    <>
      <Image
        {...size}
        className={styles.whiteboard}
        src="/brand/chalk-logo-darkgray-transparent.webp"
        alt={product.name}
        fetchPriority={fetchPriority}
      />
      <Image
        {...size}
        className={styles.blackboard}
        src="/brand/chalk-logo-blue-transparent.webp"
        alt={product.name}
        fetchPriority={fetchPriority}
      />
    </>
  );
}
