/**
 * Analytics hook. A no-op until a privacy-friendly counter (GoatCounter or
 * Cloudflare Web Analytics) is added. Never send what the player typed.
 */
export type TrackEvent =
  | "quick_fork"
  | "moment_select"
  | "ambition_select"
  | "move_written"
  | "hint_open"
  | "tone_change"
  | "copy_seed"
  | "copy_failed"
  | "launch_provider"
  | "submit_click";

export function track(event: TrackEvent, detail?: string): void {
  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.debug("[track]", event, detail ?? "");
  }
}
