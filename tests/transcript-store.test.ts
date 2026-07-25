import { describe, expect, it } from "vitest";
import { buildTranscriptAnalytics } from "../src/analytics/transcript-store.js";

describe("buildTranscriptAnalytics", () => {
  it("derives account-level metrics without copying the transcript body", () => {
    const record = buildTranscriptAnalytics(
      {
        id: "call-17",
        accountId: "acme-health",
        durationSeconds: 320,
        body: "The migration was helpful, but reliability remains important.",
        startedAt: new Date("2026-07-20T10:00:00Z")
      },
      new Date("2026-07-20T10:10:00Z")
    );

    expect(record.accountId).toBe("acme-health");
    expect(record.metrics.durationSeconds).toBe(320);
    expect(record.metrics.topics).toContain("migration");
    expect(record).not.toHaveProperty("body");
  });
});

