import type { ReactNode } from "react";
import styles from "./Section.module.css";

type SectionProps = {
  variant: "board" | "surface" | "alt";
  as?: "section" | "footer";
  id?: string;
  labelledBy?: string;
  narrow?: boolean;
  underNav?: boolean;
  bordered?: "top" | "both";
  children: ReactNode;
};

/** A full-width band with chalk shading and centered content. */
export function Section({
  variant,
  as: Element = "section",
  id,
  labelledBy,
  narrow = false,
  underNav = false,
  bordered,
  children,
}: SectionProps) {
  return (
    <Element
      id={id}
      aria-labelledby={labelledBy}
      className={styles.section}
      data-variant={variant}
      data-bordered={bordered}
      data-under-nav={underNav || undefined}
    >
      <div className={styles.content} data-narrow={narrow || undefined}>
        {children}
      </div>
    </Element>
  );
}
