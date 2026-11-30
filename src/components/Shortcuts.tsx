import { shortcuts } from "@/content/shortcuts";
import { numberWord } from "@/lib/numberWord";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";
import styles from "./Shortcuts.module.css";

export function Shortcuts() {
  return (
    <Section variant="board" id="shortcuts" labelledBy="shortcuts-title" narrow>
      <SectionHeading
        id="shortcuts-title"
        title="Keyboard first"
        note={`${numberWord(shortcuts.length)} shortcuts cover almost everything.`}
        swash={{ color: "sky", width: 180 }}
      />
      <ul className={styles.list}>
        {shortcuts.map(({ action, keys }) => (
          <li key={action} className={styles.row}>
            <span>{action}</span>
            <span className={styles.keys}>
              {keys.map((key) => (
                <kbd key={key}>{key}</kbd>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
