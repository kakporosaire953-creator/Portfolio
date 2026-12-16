import localFont from "next/font/local";

// OFL fonts, self-hosted and preloaded by Next. Latin includes French accents
// and œ. Next's metric-adjusted Arial fallback reserves the text's geometry.
export const bodyFont = localFont({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  variable: "--font-krafter-body",
  display: "swap",
  weight: "100 1000",
  style: "normal",
  adjustFontFallback: "Arial",
  fallback: ["Arial", "sans-serif"],
});
export const annotationFont = localFont({
  src: "../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-krafter-mono",
  display: "swap",
  weight: "100 800",
  style: "normal",
  adjustFontFallback: false,
  fallback: ["monospace"],
});
