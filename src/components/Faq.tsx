import { Plus } from "lucide-react";
import { faqs } from "@/content/faqs";
import styles from "./Faq.module.css";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

export function Faq() {
  return (
    <Section variant="surface" id="faq" labelledBy="faq-title" narrow>
      <SectionHeading id="faq-title" title="Questions" swash={{ color: "lilac", width: 160 }} />
      <div className={styles.list}>
        {faqs.map(({ question, answer }, index) => (
          <details key={question} className={styles.card} open={index === 0}>
            <summary>
              {question}
              <Plus className={styles.marker} size={20} aria-hidden="true" />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
