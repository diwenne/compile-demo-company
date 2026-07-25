import { describe, expect, it } from "vitest";
import { isCallAnalyticsEvent } from "../src/analytics/call-analytics-event.js";

describe("isCallAnalyticsEvent", () => {
  it("accepts a complete version-one event", () => {
    expect(
      isCallAnalyticsEvent({
        version: 1,
        callId: "call-17",
        accountId: "acme-health",
        durationSeconds: 320,
        sentiment: "neutral",
        topics: ["migration"],
        processedAt: "2026-07-20T10:10:00.000Z"
      })
    ).toBe(true);
  });

  it("rejects an event without an account identifier", () => {
    expect(
      isCallAnalyticsEvent({ version: 1, callId: "call-17" })
    ).toBe(false);
  });
});
