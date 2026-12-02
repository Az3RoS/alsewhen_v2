import type { Metadata, Viewport } from "next";
import { KitLoader } from "@/components/KitLoader";
import { BASE_PATH } from "@/content";

export const metadata: Metadata = {
  title: "World Seeds: a history game for your own AI",
  description: "Pick a real moment from history, write your own move, and your AI referees what changes. Free in ChatGPT, Claude, Gemini and Copilot.",
  icons: { icon: `${BASE_PATH}/favicon.svg` },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#0a0d14" };

const A = `${BASE_PATH}/assets`;
// Palette, type and radius exactly as scripts/start.mjs printed them: blue-black-cornflower and gabarito (the first
// palette's crimson accent is 2.8:1 on its ground, under the focus ring's 3:1; the first pairing failed hero-lines).
const ROOT = `:root{
  --p-bg:#0a0d14;--p-surface:#131824;--p-ink:#e9edf3;--p-muted:#8891a1;
  --p-accent:#5ab9fc;--p-accent-ink:#0a0d14;--p-action:#5ab9fc;--p-action-ink:#0a0d14;
  --p-inv-bg:#e9edf3;--p-inv-surface:#d7dbe1;--p-inv-ink:#0a0d14;--p-inv-muted:#54575f;
  --p-inv-accent:#0a0d14;--p-inv-accent-ink:#e9edf3;--p-inv-action:#0a0d14;--p-inv-action-ink:#e9edf3;
  --font-display:"Gabarito",system-ui,sans-serif;--font-text:"Figtree",system-ui,sans-serif;
  --font-mono:"DM Mono",ui-monospace,"SFMono-Regular",Menlo,Consolas,monospace;
  --display-weight:400;--display-tracking:-0.03em;--display-tracking-xl:-0.04em;--ly-scale:0.98;}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" data-type="software" data-radius="soft" data-ground="sage" data-buttons="tonal" data-motion suppressHydrationWarning>
      <head>
        <meta name="site-kind" content="software" />
        <meta name="page-type" content="software" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Gabarito:wght@400..700&family=Figtree:wght@400..600&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href={`${A}/system.css`} />
        <link rel="stylesheet" href={`${A}/ui/cards.css`} />
        <link rel="stylesheet" href={`${A}/motion/motion.css`} />
        <link rel="stylesheet" href={`${A}/backgrounds/backgrounds.css`} />
        <link rel="stylesheet" href={`${A}/layout/layout.css`} />
        <link rel="stylesheet" href={`${A}/icons/icon.css`} />
        <style dangerouslySetInnerHTML={{ __html: ROOT }} />
        <link rel="stylesheet" href={`${A}/world.css`} />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('m-enter');setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700);document.documentElement.classList.add('mo-js');setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500)" }} />
        <script src={`${A}/backgrounds/backgrounds.js`} />
        <link rel="modulepreload" href={`${A}/moments/moments.js`} />
        <link rel="modulepreload" href={`${A}/moments/lib.js`} />
        <link rel="modulepreload" href={`${A}/moments/word-highlight/moment.js`} />
      </head>
      <body>
        {children}
        <KitLoader base={A} />
      </body>
    </html>
  );
}
