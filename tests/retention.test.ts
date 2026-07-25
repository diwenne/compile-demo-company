import { describe, expect, it } from "vitest";
import {
  derivedMetricsExpireAt,
  rawTranscriptExpiresAt
} from "../src/privacy/retention.js";
import { redactPii } from "../src/privacy/redact-pii.js";

describe("privacy helpers", () => {
  it("redacts email addresses and phone numbers", () => {
    const result = redactPii(
      "Contact patient@example.com or (415) 555-0101."
    );
    expect(result).toBe(
      "Contact [REDACTED EMAIL] or [REDACTED PHONE]."
    );
  });

  it("expires raw transcript data after seven days", () => {
    const createdAt = new Date("2026-07-01T00:00:00Z");
    expect(rawTranscriptExpiresAt(createdAt).toISOString()).toBe(
      "2026-07-08T00:00:00.000Z"
    );
  });

  it("expires derived metrics after thirty days", () => {
    const createdAt = new Date("2026-07-01T00:00:00Z");
    expect(derivedMetricsExpireAt(createdAt).toISOString()).toBe(
      "2026-07-31T00:00:00.000Z"
    );
  });
});

