import type {
  CallTranscript,
  TranscriptAnalyticsRecord
} from "../types.js";
import { aggregateCallMetrics } from "./aggregate-call-metrics.js";

/**
 * Builds the derived analytics record consumed by account-level reporting.
 * Persistence behavior is intentionally left to the application layer.
 */
export const buildTranscriptAnalytics = (
  transcript: CallTranscript,
  now = new Date()
): TranscriptAnalyticsRecord => ({
  callId: transcript.id,
  accountId: transcript.accountId,
  metrics: aggregateCallMetrics(transcript),
  processedAt: now
});

