import type { ReactNode } from "react";
import styles from "./ButtonLink.module.css";

type ButtonLinkProps = { href: string; variant: "primary" | "outline"; compact?: boolean; children: ReactNode };

export function ButtonLink({ href, variant, compact = false, children }: ButtonLinkProps) {
  return (
    <a className={styles.button} data-variant={variant} data-compact={compact || undefined} href={href}>
      {children}
    </a>
  );
}
