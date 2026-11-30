import type { Shortcut } from "./types";

export const shortcuts: readonly Shortcut[] = [
  { action: "New note", keys: ["Ctrl", "Alt", "N"] },
  { action: "New diagram", keys: ["Ctrl", "Alt", "D"] },
  { action: "Search notes and diagrams", keys: ["Ctrl", "K"] },
  { action: "Find in a note", keys: ["Ctrl", "F"] },
  { action: "Link a note", keys: ["/page"] },
  { action: "Embed a diagram", keys: ["/diagram"] },
  { action: "Fold the sidebar", keys: ["Ctrl", "\\"] },
  { action: "Back and forward", keys: ["Alt", "←", "→"] },
  { action: "Copy as Markdown", keys: ["Ctrl", "Shift", "C"] },
];
