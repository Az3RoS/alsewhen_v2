import type { Metadata, Viewport } from "next";
import { KitLoader } from "@/components/KitLoader";
import { BASE_PATH } from "@/content";

export const metadata: Metadata = {
  title: "alsewhen: a history game for your AI companion",
  description: "Every world that almost was. Pick a real moment in history, make your move, and play out what changes with your own AI.",
  icons: { icon: `${BASE_PATH}/favicon.svg` },
  referrer: "strict-origin-when-cross-origin",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#f0ebe1" };

const A = `${BASE_PATH}/assets`;
// What backgrounds.js works out from the brand palette (assets/brand.css), set up front so the first paint, before
// the deferred script runs, already has it. backgrounds.js keeps values the page set. Re-read them if the palette changes.
const GROUND = { "--g-kl": "0.641", "--g-k": "0.641", "--g-kp": "0.080", "--g-kd": "0.788" } as React.CSSProperties;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" data-type="software" data-radius="sharp" data-ground="sand" data-buttons="solid" data-motion data-mode="light" style={GROUND} suppressHydrationWarning>
      <head>
        <meta name="site-kind" content="software" />
        <meta name="page-type" content="software" />
        {/* The hero heading's face; the rest load as the page uses them (preloading the italic too was slower on a phone). */}
        <link rel="preload" href={`${BASE_PATH}/fonts/literata-latin-normal.woff2`} as="font" type="font/woff2" crossOrigin="" />
        {/* site.css imports the kit, the fonts, the brand tokens and world.css; the build inlines it into one file. */}
        <link rel="stylesheet" href={`${A}/site.css`} />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('m-enter');setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700);document.documentElement.classList.add('mo-js');setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500)" }} />
        {/* The moments (assets/moments) are not preloaded: system.js loads them after hydration and their sections sit
            below the first screen, so preloading them only took bandwidth from the stylesheet on a slow phone. */}
        <script src={`${A}/backgrounds/backgrounds.js`} defer />
      </head>
      <body>
        {children}
        <KitLoader base={A} />
      </body>
    </html>
  );
}
