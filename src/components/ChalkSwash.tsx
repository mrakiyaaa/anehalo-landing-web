import styles from "./ChalkSwash.module.css";

export type ChalkSwashProps = { width?: number; color?: "sky" | "lilac" };

const ASPECT_RATIO = 220 / 18;

/** A hand-drawn chalk stroke under a heading. */
export function ChalkSwash({ width = 220, color = "sky" }: ChalkSwashProps) {
  return (
    <svg
      className={styles.swash}
      data-color={color}
      viewBox="0 0 220 18"
      width={width}
      height={Math.round(width / ASPECT_RATIO)}
      aria-hidden="true"
    >
      <path d="M4 12 C 60 4, 140 4, 216 9" />
    </svg>
  );
}
