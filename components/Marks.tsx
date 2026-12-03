import { Diamond } from "@/components/PlayFrame";

/** Difficulty as diamonds: one for Casual, two for Heroic, three for Mythic. */
export function Marks({ n }: { n: number }) {
  return <span className="marks" aria-label={`Difficulty ${n} of 3`}>{[1, 2, 3].map((i) => <span key={i} className={i <= n ? "is-on" : ""}><Diamond size={9} /></span>)}</span>;
}
