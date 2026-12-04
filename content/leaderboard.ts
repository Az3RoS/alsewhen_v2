import type { LeaderEntry } from "./types";
import entries from "./leaderboard.json";

/**
 * Checked Fork Cards, placed by a person. Empty until real cards are sent in.
 * Never add an entry that a real player did not submit and agree to show.
 * The JSON is edited by scripts/board.ts (the board workflow); `issue` traces an entry to its GitHub issue.
 */
export const leaderboard: LeaderEntry[] = entries as LeaderEntry[];
