import { describe, expect, it } from "vitest";
import { persistTranscript } from "../src/analytics/transcript-store.js";
import type {
  StoredTranscriptRecord,
  TranscriptAnalyticsRecord
} from "../src/types.js";

describe("persistTranscript", () => {
  it("stores the transcript and its derived analytics", async () => {
    const transcripts: StoredTranscriptRecord[] = [];
    const analytics: TranscriptAnalyticsRecord[] = [];

    await persistTranscript(
      {
        id: "call-17",
        accountId: "acme-health",
        durationSeconds: 320,
        body: "Patient email is patient@example.com.",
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

    expect(transcripts[0]?.body).toBe(
      "Patient email is patient@example.com."
    );
    expect(transcripts[0]?.expiresAt).toBeUndefined();
    expect(analytics[0]?.metrics.durationSeconds).toBe(320);
  });
});

