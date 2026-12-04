// Runs after `next build` on the static export in out/:
// 1. inlines the @imports of out/assets/site.css, in order and without comments, so the page has one render-blocking
//    stylesheet;
// 2. writes a Content-Security-Policy <meta> into every page, with a sha256 hash for each inline script
//    (GitHub Pages cannot set headers, and Next's export inlines its bootstrap scripts).
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { dirname, join, relative } from "node:path";

const OUT = "out";

const site = join(OUT, "assets/site.css");
// shortcut: comments are cut with a regex, which would also cut a "/*" inside a CSS string (none today); use a real minifier if one appears.
const bare = (text) => text.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s+/gm, "");
const css = bare(readFileSync(site, "utf8")).replace(/@import url\("([^"]+)"\);/g, (_, href) => {
  const file = join(dirname(site), href);
  const body = bare(readFileSync(file, "utf8"));
  // A file in another folder would need its relative url()s rewritten; none has any today, so refuse rather than break.
  if (dirname(file) !== dirname(site) && /url\(\s*(?!["']?(?:data:|#|%23))/.test(body))
    throw new Error(`postbuild: ${relative(OUT, file)} has a relative url(); rewrite it before inlining`);
  if (body.includes("@import")) throw new Error(`postbuild: nested @import in ${relative(OUT, file)}`);
  return body;
});
if (css.includes("@import")) throw new Error("postbuild: site.css still has an @import");
writeFileSync(site, css);

// out/assets holds the kit's own demo pages and fragments, not site pages.
const pages = readdirSync(OUT, { recursive: true }).filter((f) => f.endsWith(".html") && !f.startsWith("assets/"));
for (const page of pages) {
  const file = join(OUT, page);
  let html = readFileSync(file, "utf8");
  if (html.includes('http-equiv="Content-Security-Policy"')) throw new Error(`postbuild: ${page} already has a CSP`);
  const hashes = new Set();
  for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g))
    if (!/\bsrc=/.test(attrs) && body) hashes.add(`'sha256-${createHash("sha256").update(body).digest("base64")}'`);
  const csp = [
    "default-src 'self'",
    `script-src 'self' ${[...hashes].join(" ")}`.trim(),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ");
  const meta = `<meta http-equiv="Content-Security-Policy" content="${csp}"/>`;
  // The policy covers only what comes after it, so it goes first in <head>, after the charset.
  const at = html.match(/<head[^>]*>(\s*<meta charSet="utf-8"\/>)?/i);
  if (!at) throw new Error(`postbuild: no <head> in ${page}`);
  html = html.slice(0, at.index + at[0].length) + meta + html.slice(at.index + at[0].length);
  writeFileSync(file, html);
}
console.log(`postbuild: site.css ${Math.round(css.length / 1024)} KB, CSP in ${pages.length} pages`);
