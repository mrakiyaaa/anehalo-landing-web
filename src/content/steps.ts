import { product } from "@/config/product";
import type { Step } from "./types";

export const steps: readonly Step[] = [
  {
    title: "Press Ctrl Alt N",
    text: `A blank note opens instantly, from any app, even when ${product.name} is in the tray.`,
    color: "mint",
  },
  {
    title: "Type or sketch",
    text: "Write rich notes, or draw a hand-drawn diagram right inside the note.",
    color: "sky",
  },
  {
    title: "It saves itself",
    text: "No save button. Every change lands in a plain file in your notes folder.",
    color: "peach",
  },
];
