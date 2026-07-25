import type { Sentiment } from "../types.js";

export type CallAnalyticsEvent = {
  version: 1;
  callId: string;
  accountId: string;
  durationSeconds: number;
  sentiment: Sentiment;
  topics: string[];
  processedAt: string;
};

export const isCallAnalyticsEvent = (
  value: unknown
): value is CallAnalyticsEvent => {
  if (!value || typeof value !== "object") return false;
  const event = value as Record<string, unknown>;

  return (
    event.version === 1 &&
    typeof event.callId === "string" &&
    typeof event.accountId === "string" &&
    typeof event.durationSeconds === "number" &&
    (event.sentiment === "positive" ||
      event.sentiment === "neutral" ||
      event.sentiment === "negative") &&
    Array.isArray(event.topics) &&
    event.topics.every((topic) => typeof topic === "string") &&
    typeof event.processedAt === "string"
  );
};
