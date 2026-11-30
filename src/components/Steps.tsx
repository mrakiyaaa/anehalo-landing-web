import { steps } from "@/content/steps";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";
import styles from "./Steps.module.css";

export function Steps() {
  return (
    <Section variant="surface" labelledBy="steps-title">
      <SectionHeading id="steps-title" title="Open it. Type. Done." swash={{ color: "sky" }} />
      <ol className={styles.grid}>
        {steps.map(({ title, text, color }, index) => (
          <li key={title} className={styles.card} data-chalk={color}>
            <h3>
              {index + 1} · {title}
            </h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
