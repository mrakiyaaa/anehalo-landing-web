import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { Theme } from "@/theme/theme";

type Rgba = { r: number; g: number; b: number; a: number };

const MINIMUM = 4.5;
// Git may check the file out with Windows line endings.
const css = readFileSync("src/styles/tokens.css", "utf8").replaceAll("\r\n", "\n");

function tokens(selector: string): Map<string, string> {
  const block = css.split(`\n${selector} {`)[1]?.split("\n}")[0] ?? "";
  return new Map([...block.matchAll(/--([\w-]+): (#\w{6}|rgba\([^)]+\));/g)].map(([, name = "", value = ""]) => [name, value]));
}

const palettes: Record<Theme, Map<string, string>> = {
  light: tokens(":root"),
  dark: tokens(':root[data-theme="dark"]'),
};

function parse(value: string): Rgba {
  const channels = value.startsWith("#")
    ? [1, 3, 5].map((start) => parseInt(value.slice(start, start + 2), 16))
    : value.slice(5, -1).split(",").map(Number);
  const [r = 0, g = 0, b = 0, a = 1] = channels;
  return { r, g, b, a };
}

function over(top: Rgba, below: Rgba): Rgba {
  const mix = (key: "r" | "g" | "b") => top[key] * top.a + below[key] * (1 - top.a);
  return { r: mix("r"), g: mix("g"), b: mix("b"), a: 1 };
}

function luminance({ r, g, b }: Rgba): number {
  const linear = (channel: number) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
}

function contrast(a: Rgba, b: Rgba): number {
  const [lighter = 0, darker = 0] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (lighter + 0.05) / (darker + 0.05);
}

const colors = ["sky", "lilac", "mint", "butter", "peach", "rose"];
const surfaces = ["page", "alt", "board", "card", "note"];
// [text, background, what the background sits on]
const pairs: [string, string, string][] = [
  ...["text", "muted", "heading", "link"].flatMap((text) => surfaces.map((on): [string, string, string] => [text, on, on])),
  ["btn-text", "btn-bg", "page"],
  ["heading", "nav-bg", "page"],
  ...colors.map((color): [string, string, string] => [`${color}-ink`, `${color}-chip`, "card"]),
  ...colors.map((color): [string, string, string] => ["text", `${color}-chip`, "page"]),
  ...colors.map((color): [string, string, string] => [`${color}-ink`, "card", "card"]),
];

describe.each(["light", "dark"] as const)("%s theme", (theme) => {
  it.each(pairs)("%s on %s is readable", (text, background, under) => {
    const color = (name: string) => {
      const value = palettes[theme].get(name);
      if (!value) throw new Error(`No --${name} in the ${theme} theme`);
      return parse(value);
    };
    expect(contrast(color(text), over(color(background), color(under)))).toBeGreaterThanOrEqual(MINIMUM);
  });
});
