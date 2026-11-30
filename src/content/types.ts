import type { LucideIcon } from "lucide-react";

export type ChalkColor = "sky" | "lilac" | "mint" | "butter" | "peach" | "rose";

export type Step = { title: string; text: string; color: ChalkColor };

export type Feature = { title: string; text: string; color: ChalkColor; icon: LucideIcon };

export type Shortcut = { action: string; keys: readonly string[] };

export type FaqEntry = { question: string; answer: string };
