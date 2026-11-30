import type { Metadata, Viewport } from "next";
import { Figtree, Fredoka } from "next/font/google";
import { product } from "@/config/product";
import { DEFAULT_THEME, THEME_COLORS } from "@/theme/theme";
import { themeScript } from "@/theme/themeScript";
import "./globals.css";

// adjustFontFallback is off so glyphs these fonts lack, like the ← → keys, fall back to Segoe UI.
const fredoka = Fredoka({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-fredoka",
  display: "swap",
  adjustFontFallback: false,
});
const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-figtree",
  display: "swap",
  adjustFontFallback: false,
});

const description = `${product.tagline} Sketch hand-drawn diagrams right inside your notes, fully offline.`;
const socialCard = { url: "/og.png", width: 1200, height: 630, alt: `${product.name}. ${product.tagline}` };

export const metadata: Metadata = {
  metadataBase: new URL(product.siteUrl),
  title: product.pageTitle,
  description,
  keywords: [product.name, "Anehalo", "notes", "diagrams", "Markdown", "Excalidraw", "Windows"],
  alternates: { canonical: "/" },
  authors: [{ name: product.author, url: product.authorUrl }],
  openGraph: {
    type: "website",
    url: "/",
    siteName: product.name,
    title: product.pageTitle,
    description,
    images: [socialCard],
  },
  twitter: { card: "summary_large_image", title: product.pageTitle, description, images: [socialCard] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: THEME_COLORS[DEFAULT_THEME],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme={DEFAULT_THEME}
      className={`${fredoka.variable} ${figtree.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
