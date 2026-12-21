import posthog from "posthog-js";

// The PostHog project key is public by design (it can only ingest events).
const POSTHOG_KEY =
  process.env.NEXT_PUBLIC_POSTHOG_KEY ??
  "phc_s4bfU2jSTYRwuhU6ed4Afj2AUweNryKc5og6gYxYeYtV";
const POSTHOG_HOST =
  process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://eu.i.posthog.com";

let initialized = false;

/**
 * Initializes PostHog once, in the browser only. Returns false (and does
 * nothing) when no key is configured, so analytics is a no-op.
 */
export function initAnalytics(): boolean {
  if (typeof window === "undefined" || !POSTHOG_KEY) return false;
  if (initialized) return true;

  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    persistence: "memory", // cookieless: nothing stored in cookies/localStorage
    autocapture: false, // never capture clicks or input values automatically
    capture_pageview: true,
    disable_session_recording: true,
    person_profiles: "identified_only",
  });
  initialized = true;
  return true;
}

export function captureEvent(
  event: string,
  properties: Record<string, unknown>,
): void {
  if (!initAnalytics()) return;
  posthog.capture(event, properties, { send_instantly: true });
}
