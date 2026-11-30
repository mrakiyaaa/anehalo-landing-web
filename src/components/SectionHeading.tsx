import { ChalkSwash, type ChalkSwashProps } from "./ChalkSwash";
import styles from "./SectionHeading.module.css";

type SectionHeadingProps = { id: string; title: string; note?: string; swash: ChalkSwashProps };

export function SectionHeading({ id, title, note, swash }: SectionHeadingProps) {
  return (
    <div className={styles.heading}>
      <h2 id={id}>{title}</h2>
      {note && <p>{note}</p>}
      <ChalkSwash {...swash} />
    </div>
  );
}
