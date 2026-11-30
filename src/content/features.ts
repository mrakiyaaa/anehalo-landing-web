import { Check, Download, FileImage, Folder, LayoutTemplate, Lock, Palette, Search, Workflow } from "lucide-react";
import type { Feature } from "./types";

export const features: readonly Feature[] = [
  {
    title: "Hand-drawn diagrams",
    text: "Flowcharts, mind maps and wireframes. Excalidraw-based and fully offline.",
    color: "sky",
    icon: Workflow,
  },
  {
    title: "Diagrams inside notes",
    text: "Type /diagram to embed a live preview. Links and backlinks work both ways.",
    color: "lilac",
    icon: FileImage,
  },
  {
    title: "Search everything",
    text: "Ctrl K finds text in notes and inside diagrams, in English, Sinhala and Tamil.",
    color: "mint",
    icon: Search,
  },
  {
    title: "Saves itself",
    text: "Auto-save on every change, and again when you close the window.",
    color: "butter",
    icon: Check,
  },
  {
    title: "Plain files you own",
    text: "Notes are Markdown, diagrams are .excalidraw files, in a folder you choose.",
    color: "peach",
    icon: Folder,
  },
  {
    title: "Offline and private",
    text: "No account, no cloud. Nothing leaves your PC.",
    color: "rose",
    icon: Lock,
  },
  {
    title: "Templates and libraries",
    text: "Start from a flowchart, mind map, wireframe or ER template, and keep your own shapes.",
    color: "sky",
    icon: LayoutTemplate,
  },
  {
    title: "Your colors",
    text: "Seven pastel chalk accents, whiteboard and blackboard themes, and a sidebar that folds away.",
    color: "lilac",
    icon: Palette,
  },
  {
    title: "Export anything",
    text: "Copy as Markdown, save as PDF, export diagrams as PNG or SVG.",
    color: "mint",
    icon: Download,
  },
];
