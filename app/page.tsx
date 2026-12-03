import days from "@/content/schedule.json";
import { Hub } from "@/components/Hub";
import type { Day } from "@/lib/schedule";

// Built every day just after 00:00 UTC; the page then reads the visitor's own date for what is open.
export default function Home() {
  return <Hub days={days as Day[]} built={new Date().toISOString().slice(0, 10)} />;
}
