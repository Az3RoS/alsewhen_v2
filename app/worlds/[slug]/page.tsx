import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BASE_PATH, SITE_URL, episodes, getEpisode, planned } from "@/content";
import { EpisodeExperience } from "@/components/EpisodeExperience";
import { Footer, TopBar } from "@/components/Chrome";
import { MoreWorlds } from "@/components/MoreWorlds";

export const dynamicParams = false;

export function generateStaticParams() {
  return episodes.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ep = getEpisode(slug);
  if (!ep) return {};
  const title = `${ep.title} · ${ep.context.place}, ${ep.context.year}`;
  return {
    title,
    description: ep.hook,
    openGraph: { title, description: ep.hook, type: "article" },
    alternates: { types: { "text/markdown": `${BASE_PATH}/worlds/${ep.slug}/seed.md` } },
  };
}

export default async function EpisodePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ep = getEpisode(slug);
  if (!ep) notFound();

  const pageUrl = `${SITE_URL}${BASE_PATH}/worlds/${ep.slug}/`;
  const seedPath = `${SITE_URL}${BASE_PATH}/worlds/${ep.slug}/seed.md`;

  return (
    <>
      <TopBar />
      <main>
        <EpisodeExperience ep={ep} pageUrl={pageUrl} seedPath={seedPath} />
        <section className="section" aria-label="More worlds">
          <div className="wrap">
            <MoreWorlds worlds={planned} />
          </div>
        </section>
      </main>
      <Footer />
      <div className="page-pad" aria-hidden="true" />
    </>
  );
}
