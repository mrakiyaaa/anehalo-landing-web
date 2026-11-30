import { product } from "@/config/product";
import type { ChalkColor } from "./types";

type MockFolder = { name: string; count: number; color?: ChalkColor };
type MockNote = { title: string; text: string; link?: string; folder: string; color: ChalkColor; edited: string };

export const mockFolders: readonly MockFolder[] = [
  { name: "All notes", count: 8 },
  { name: "Work", count: 3, color: "sky" },
  { name: "Study", count: 1, color: "mint" },
  { name: "Projects", count: 2, color: "lilac" },
  { name: "Gym", count: 1, color: "rose" },
  { name: "Ideas", count: 1, color: "butter" },
];

export const mockNotes: readonly MockNote[] = [
  {
    title: "Sprint demo on Friday",
    text: "Show the new login flow, then link the test cases.",
    folder: "Work",
    color: "sky",
    edited: "Just now",
  },
  {
    title: "Login flow test cases",
    text: "Valid, invalid and locked-account paths.",
    link: "Playwright locators",
    folder: "Work",
    color: "sky",
    edited: "12 min ago",
  },
  {
    title: "ISTQB revision",
    text: "Equivalence partitioning, boundary values, decision tables.",
    folder: "Study",
    color: "mint",
    edited: "Yesterday",
  },
  {
    title: `${product.name} feature list`,
    text: "Auto-save, /page links, PDF export, dark mode.",
    link: `${product.name} build phases`,
    folder: "Projects",
    color: "lilac",
    edited: "2 days ago",
  },
  {
    title: "Push day",
    text: "Bench 4x8, incline press 3x10, lateral raises 3x15.",
    folder: "Gym",
    color: "rose",
    edited: "Sunday",
  },
  {
    title: "App name ideas",
    text: "Short, soft, easy to type.",
    folder: "Ideas",
    color: "butter",
    edited: "31 Oct",
  },
];
