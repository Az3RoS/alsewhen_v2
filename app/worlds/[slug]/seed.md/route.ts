import { BASE_PATH, SITE_URL, episodes, getEpisode } from "@/content";
import { buildSeedDoc } from "@/lib/seed";

// Plain-text seed for AIs that read a URL. Generated as a static file at build time.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return episodes.map((e) => ({ slug: e.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ep = getEpisode(slug)!;
  // ASCII only: a host may serve .md without a charset, and an AI reads this file raw.
  const body = buildSeedDoc(ep, `${SITE_URL}${BASE_PATH}/worlds/${ep.slug}/`).replace(/[\u00b7\u2014\u2013]/g, "-").replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"');
  return new Response(body, { headers: { "content-type": "text/markdown; charset=utf-8" } });
}
