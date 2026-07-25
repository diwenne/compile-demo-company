import { describe, expect, it } from "vitest";
import { persistTranscriptAnalytics } from "../src/analytics/transcript-store.js";
import type {
  StoredTranscriptRecord,
  TranscriptAnalyticsRecord
} from "../src/types.js";

describe("persistTranscriptAnalytics", () => {
  it("redacts and expires transcript data while retaining metrics", async () => {
    const transcripts: StoredTranscriptRecord[] = [];
    const analytics: TranscriptAnalyticsRecord[] = [];

    await persistTranscriptAnalytics(
      {
        id: "call-17",
        accountId: "acme-health",
        durationSeconds: 320,
        body: "Patient email is patient@example.com. Migration was helpful.",
        startedAt: new Date("2026-07-20T10:00:00Z")
      },
      {
        insert: async (record) => {
          analytics.push(record);
        }
      },
      {
        insert: async (record) => {
          transcripts.push(record);
        },
        deleteExpired: async () => 0
      },
      new Date("2026-07-20T10:10:00Z")
    );

    expect(transcripts[0]?.body).toContain("[REDACTED EMAIL]");
    expect(transcripts[0]?.expiresAt?.toISOString()).toBe(
      "2026-07-27T10:10:00.000Z"
    );
    expect(analytics[0]?.metrics.topics).toContain("migration");
    expect(analytics[0]?.expiresAt?.toISOString()).toBe(
      "2026-08-19T10:10:00.000Z"
    );
  });
});

