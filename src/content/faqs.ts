import { product } from "@/config/product";
import type { FaqEntry } from "./types";

export const faqs: readonly FaqEntry[] = [
  {
    question: `Anehalo is now ${product.name}?`,
    answer: `Yes. Same app, new name. Install ${product.name} over Anehalo and your notes stay exactly where they were.`,
  },
  {
    question: "Where are my diagrams saved?",
    answer:
      "As .excalidraw files in your notes folder. They also open on excalidraw.com. A diagram embedded in a note shows as a link in other Markdown apps.",
  },
  {
    question: "Why does Windows show a warning?",
    answer:
      "The installer isn't code-signed yet, so SmartScreen doesn't recognise it. Choose More info, then Run anyway, but only for installers downloaded from this page.",
  },
  {
    question: "Do I need an account?",
    answer: `No. ${product.name} works fully offline and never sends your notes anywhere.`,
  },
  {
    question: "Where are my notes saved?",
    answer: `In a folder on your PC. The default is Documents\\${product.name}. You can pick another folder during setup or later in Settings. Folders are real folders and notes are .md files.`,
  },
  {
    question: "Can I open my notes in other apps?",
    answer:
      "Yes, they are Markdown files. Text color, size, underline and highlight are saved as small HTML tags, which other apps may ignore or show as plain text. Everything else is standard Markdown.",
  },
  {
    question: "Does it sync between devices?",
    answer: `Not by itself. Choose a notes folder inside OneDrive or Dropbox and that app does the syncing. ${product.name} reloads a note when its file changes on disk.`,
  },
  {
    question: "What happens to my notes if I uninstall?",
    answer: "Uninstalling keeps your notes folder and your settings.",
  },
  {
    question: "Which languages can I write in?",
    answer:
      "Any language your keyboard supports, including Sinhala and Tamil. Search and PDF export work with them too.",
  },
  {
    question: "Is there a Mac or Linux version?",
    answer: `Not yet. ${product.name} is for ${product.os} for now.`,
  },
];
