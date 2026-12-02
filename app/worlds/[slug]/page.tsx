import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { episodes, getEpisode } from "@/content";
import { World } from "@/components/World";

export const dynamicParams = false;
export const generateStaticParams = () => episodes.map((e) => ({ slug: e.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const ep = getEpisode((await params).slug);
  return ep ? { title: `${ep.title}, ${ep.context.region} ${ep.context.year}: a history game for your AI`, description: ep.hook } : {};
}

export default async function EpisodePage({ params }: { params: Promise<{ slug: string }> }) {
  const ep = getEpisode((await params).slug);
  if (!ep) notFound();
  return <World ep={ep} />;
}
