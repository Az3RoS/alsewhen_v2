import type { Metadata } from "next";
import { BASE_PATH, SITE_URL, episodes } from "@/content";
import { World } from "@/components/World";

const ep = episodes[episodes.length - 1];

// The home page is the latest world; its permanent address is /worlds/<slug>/.
export const metadata: Metadata = { alternates: { canonical: `${SITE_URL}${BASE_PATH}/worlds/${ep.slug}/` } };

export default function Home() {
  return <World ep={ep} />;
}
