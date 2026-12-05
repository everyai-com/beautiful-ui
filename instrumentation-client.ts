import posthog from "posthog-js";

const projectToken = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;

if (!projectToken || !host) {
  // Analytics is optional — the app runs fine without it. Warn in development
  // so it's easy to spot, but never crash (a fresh clone has no PostHog set up).
  if (process.env.NODE_ENV === "development") {
    const missingVariable = !projectToken
      ? "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN"
      : "NEXT_PUBLIC_POSTHOG_HOST";

    console.warn(
      `[analytics] ${missingVariable} is not set — PostHog is disabled. Set it to enable analytics.`,
    );
  }
} else {
  posthog.init(projectToken, {
    api_host: host,
    defaults: "2026-01-30",
    capture_exceptions: true,
    debug: process.env.NODE_ENV === "development",
  });
}

// Posthorse product analytics (https://posthorse.everyai-com.workers.dev),
// loaded lazily from its host so it stays out of the bundle. No accounts here,
// so nobody is identified; recordings mask all text and inputs (SDK default).
const POSTHORSE_HOST = "https://posthorse.everyai-com.workers.dev";
const posthorseScript = document.createElement("script");
posthorseScript.src = `${POSTHORSE_HOST}/sdk/posthorse.min.js`;
posthorseScript.async = true;
posthorseScript.onload = () => {
  const posthorse = (
    window as unknown as { posthorse?: { init(o: Record<string, unknown>): void } }
  ).posthorse;
  posthorse?.init({
    host: POSTHORSE_HOST,
    key: "phi_85d0a1373744a67ca264eb83105561e0",
    record: true,
  });
};
document.head.appendChild(posthorseScript);
