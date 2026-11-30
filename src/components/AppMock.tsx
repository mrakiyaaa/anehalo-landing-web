import { Check, Folder, Link, Minus, NotebookText, Search, Square, X } from "lucide-react";
import Image from "next/image";
import { product } from "@/config/product";
import { mockFolders, mockNotes } from "@/content/mockup";
import styles from "./AppMock.module.css";

/** Stands in for a screenshot: it scales with its container like an image and is announced as one. */
export function AppMock() {
  return (
    <div
      className={styles.frame}
      role="img"
      aria-label={`The ${product.name} home screen in a Windows window, with a folder list, a note being typed, and recent notes as colored cards.`}
    >
      <div className={styles.window}>
        <div className={styles.titleBar}>
          <span className={styles.appName}>
            <Image src="/brand/chalk-app-icon.webp" width={20} height={20} alt="" />
            {product.name}
          </span>
          <span className={styles.controls}>
            <Minus />
            <Square />
            <X />
          </span>
        </div>
        <div className={styles.sidebar}>
          <div className={styles.search}>
            <Search />
            Search notes
          </div>
          <div className={styles.quickNote}>
            <span>+ Quick note</span>
            <small>Ctrl Alt N</small>
          </div>
          <div className={styles.label}>Folders</div>
          {mockFolders.map(({ name, count, color }, index) => (
            <div key={name} className={styles.folder} data-active={index === 0 || undefined}>
              <span className={styles.folderIcon} data-chalk={color}>
                {color ? <Folder /> : <NotebookText />}
              </span>
              <span className={styles.folderName}>{name}</span>
              <span className={styles.aside}>{count}</span>
            </div>
          ))}
        </div>
        <div className={styles.main}>
          <div>
            <div className={styles.greeting}>Good afternoon, Nimali</div>
            <div className={styles.aside}>Wednesday, 4 November</div>
          </div>
          <div className={styles.capture}>
            <div>
              Sprint demo on Friday. Show the new login flow, then link the test cases.
              <span className={styles.caret} />
            </div>
            <div className={styles.captureFoot}>
              <span>
                <span className={styles.key}>/page</span> link a note
              </span>
              <span className={styles.saved} data-chalk="mint">
                <Check />
                Saved just now
              </span>
            </div>
          </div>
          <div className={styles.recent}>
            <span className={styles.recentTitle}>Recent notes</span>
            <span className={styles.aside}>8 notes · last edited first</span>
          </div>
          <div className={styles.grid}>
            {mockNotes.map(({ title, text, link, folder, color, edited }) => (
              <div key={title} className={styles.note} data-chalk={color}>
                <div className={styles.noteTitle}>{title}</div>
                <div className={styles.noteText}>{text}</div>
                {link && (
                  <div className={styles.noteLink}>
                    <Link />
                    {link}
                  </div>
                )}
                <div className={styles.noteMeta}>
                  <span className={styles.noteFolder}>{folder}</span>
                  <span>{edited}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
