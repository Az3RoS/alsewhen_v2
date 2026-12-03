// Grows content/schedule.json to six weeks ahead. Run after a world becomes playable: `npm run schedule`.
// Past days are never changed; commit the file so every build and every player gets the same worlds.
import { readFileSync, writeFileSync } from "node:fs";
import { library, SEASON } from "../content/library.ts";
import { deal, type Day } from "../lib/schedule.ts";

const file = new URL("../content/schedule.json", import.meta.url);
const past: Day[] = JSON.parse(readFileSync(file, "utf8"));
const start = Date.parse(SEASON.opensOn + "T00:00:00Z");
const until = new Date(Math.max(Date.now(), start) + 41 * 864e5).toISOString().slice(0, 10);
try {
  const added = deal(library, past, SEASON.opensOn, until);
  writeFileSync(file, JSON.stringify([...past, ...added], null, 1) + "\n");
  console.log(`Added ${added.length} days, through ${until}.`);
} catch (e) {
  console.error((e as Error).message);
  console.error("Nothing written. Make more worlds playable (content/library.ts) and run again.");
  process.exit(1);
}
