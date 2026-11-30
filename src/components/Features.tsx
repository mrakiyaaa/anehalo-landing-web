import { features } from "@/content/features";
import styles from "./Features.module.css";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

export function Features() {
  return (
    <Section variant="alt" id="features" labelledBy="features-title" bordered="both">
      <SectionHeading id="features-title" title="Everything in one small app" swash={{ color: "lilac", width: 280 }} />
      <ul className={styles.grid}>
        {features.map(({ title, text, color, icon: Icon }) => (
          <li key={title} className={styles.card} data-chalk={color}>
            <span className={styles.chip}>
              <Icon size={22} aria-hidden="true" />
            </span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
