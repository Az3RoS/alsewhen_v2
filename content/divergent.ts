import type { DivergentWorld } from "./types";
import entries from "./divergent.json";

/**
 * Outcomes players sent in that a person chose to keep as worlds: others play on from them.
 * Never add one that a real player did not submit and agree to show.
 * The JSON is edited by scripts/board.ts ("world" and "remove"); `issue` traces each to its GitHub issue.
 */
export const divergent: DivergentWorld[] = entries as DivergentWorld[];
