import type { Metadata, Viewport } from "next";
import { KitLoader } from "@/components/KitLoader";
import { BASE_PATH } from "@/content";

export const metadata: Metadata = {
  title: "alsewhen: a history game for your AI companion",
  description: "Every world that almost was. Pick a real moment in history, write your own move, and your AI referees what changes.",
  icons: { icon: `${BASE_PATH}/favicon.svg` },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#f0ebe1" };

const A = `${BASE_PATH}/assets`;
// The client's own colours through scripts/start.mjs brand (paper, ink and the red of the logo), type literata
// (forced: the wordmark is a serif). Text is set in Literata too; JetBrains Mono for codes and times.
const ROOT = `:root{
  --p-bg:#f0ebe1;--p-surface:#e8e2d6;--p-ink:#2b2722;--p-muted:#666058;
  --p-accent:#b8141c;--p-accent-ink:#f0ebe1;--p-action:#b8141c;--p-action-ink:#f0ebe1;
  --p-inv-bg:#2b2722;--p-inv-surface:#37332d;--p-inv-ink:#f0ebe1;--p-inv-muted:#a5a098;
  --p-inv-accent:#f0ebe1;--p-inv-accent-ink:#2b2722;--p-inv-action:#f0ebe1;--p-inv-action-ink:#2b2722;
  --font-display:"Literata",Georgia,serif;--font-text:"Literata",Georgia,serif;
  --font-mono:"JetBrains Mono",ui-monospace,"SFMono-Regular",Menlo,Consolas,monospace;
  --font-period:"IM Fell English",Georgia,serif;
  --font-chess:"Noto Sans Symbols 2","Segoe UI Symbol","DejaVu Sans",serif;
  --display-weight:400;--display-tracking:-0.02em;--display-tracking-xl:-0.026em;}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" data-type="software" data-radius="sharp" data-ground="sand" data-buttons="solid" data-motion suppressHydrationWarning>
      <head>
        <meta name="site-kind" content="software" />
        <meta name="page-type" content="software" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,400..700;1,7..72,400..700&family=JetBrains+Mono:wght@400;500&family=IM+Fell+English&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Symbols+2&text=%E2%99%9B%E2%99%9C%E2%99%9D%E2%99%9E%E2%99%9F&display=swap" rel="stylesheet" />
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
