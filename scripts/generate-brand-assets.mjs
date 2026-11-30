// Draws every logo, icon and the social card from the app repo's branding/ folder. Look at the results and commit them.
//   node scripts/generate-brand-assets.mjs [path to branding]   (default: ../anehalo/branding)
// The social card is rendered with Playwright's Chromium: npx playwright install chromium
import { chromium } from "@playwright/test";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const branding = path.resolve(process.argv[2] ?? path.join(root, "../anehalo/branding"));
const appIcon = path.join(branding, "icon/chalk-app-icon-1024.png");
const blackboard = path.join(branding, "source/Cyan Chalk Script on Slate.png");

const LOGOS = ["chalk-logo-darkgray-transparent", "chalk-logo-blue-transparent"];
const FAVICON_SIZES = [16, 32, 48];
// The download section shows the icon at 88px; this covers 3x screens.
const PAGE_ICON_SIZE = 264;
const APP_ICONS = [
  { file: "src/app/icon1.png", size: 192 },
  { file: "src/app/icon2.png", size: 512 },
  { file: "src/app/apple-icon.png", size: 180 },
];
// The chalk dust turns into a dull blur at tiny sizes. Same correction as the app's own icons.
const LARGEST_SHARPENED_ICON = 32;
const CONTRAST = 1.12;
const DARKEN = -8;

// The 1200x630 part of the blackboard that keeps the lettering in the upper middle, leaving room for the tagline.
const CARD = { width: 1200, height: 630 };
const CARD_CROP = { left: 0, top: 166, width: 1448, height: 760 };

async function save(file, content) {
  const target = path.join(root, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, content);
  console.log(`${file}  ${(content.length / 1024).toFixed(1)} KB`);
}

/** The lettering without its empty margin. Lossless: only the invisible pixels' leftover color is dropped. */
async function logo(name) {
  return sharp(path.join(branding, "logo", `${name}.png`))
    .trim({ background: "#00000000", threshold: 8 })
    .webp({ lossless: true, exact: false, effort: 6 })
    .toBuffer();
}

function resizedIcon(size) {
  const icon = sharp(appIcon).resize(size, size, { kernel: "lanczos3" });
  if (size > LARGEST_SHARPENED_ICON) return icon;
  return icon
    .sharpen({ sigma: 0.6, m1: 0.8, m2: 1.2 })
    .linear([CONTRAST, CONTRAST, CONTRAST, 1], [DARKEN, DARKEN, DARKEN, 0]);
}

const pngIcon = (size) => resizedIcon(size).png({ compressionLevel: 9, effort: 10 }).toBuffer();

/** An .ico file with PNG images inside, which every current browser reads. */
function encodeIco(images) {
  const HEADER = 6;
  const ENTRY = 16;
  const directory = Buffer.alloc(HEADER + ENTRY * images.length);
  directory.writeUInt16LE(1, 2);
  directory.writeUInt16LE(images.length, 4);
  let offset = directory.length;
  images.forEach(({ size, png }, index) => {
    const entry = HEADER + ENTRY * index;
    directory.writeUInt8(size, entry);
    directory.writeUInt8(size, entry + 1);
    directory.writeUInt16LE(1, entry + 4);
    directory.writeUInt16LE(32, entry + 6);
    directory.writeUInt32LE(png.length, entry + 8);
    directory.writeUInt32LE(offset, entry + 12);
    offset += png.length;
  });
  return Buffer.concat([directory, ...images.map(({ png }) => png)]);
}

async function socialCard() {
  const config = await readFile(path.join(root, "src/config/product.ts"), "utf8");
  const tagline = /tagline: "(.+)"/.exec(config)?.[1];
  if (!tagline) throw new Error("No tagline in src/config/product.ts");
  const board = await sharp(blackboard).extract(CARD_CROP).resize(CARD.width, CARD.height).png().toBuffer();
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: CARD });
    await page.setContent(
      `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600&display=block">
       <style>
         body { margin: 0; height: 100vh; background: url(data:image/png;base64,${board.toString("base64")}); }
         p { position: absolute; inset: auto 0 64px; margin: 0; text-align: center; color: #ECEFF1; font: 600 40px Fredoka; }
       </style><p>${tagline}</p>`,
      { waitUntil: "networkidle" },
    );
    const loaded = await page.evaluate(() => document.fonts.ready.then(() => document.fonts.check("600 40px Fredoka")));
    if (!loaded) throw new Error("Fredoka did not load");
    const shot = await page.screenshot();
    return sharp(shot).png({ compressionLevel: 9, effort: 10 }).toBuffer();
  } finally {
    await browser.close();
  }
}

for (const name of LOGOS) await save(`public/brand/${name}.webp`, await logo(name));
await save(
  "public/brand/chalk-app-icon.webp",
  await resizedIcon(PAGE_ICON_SIZE).webp({ lossless: true, effort: 6 }).toBuffer(),
);
for (const { file, size } of APP_ICONS) await save(file, await pngIcon(size));
const favicons = await Promise.all(FAVICON_SIZES.map(async (size) => ({ size, png: await pngIcon(size) })));
await save("src/app/favicon.ico", encodeIco(favicons));
await save("public/og.png", await socialCard());
