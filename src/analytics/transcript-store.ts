import type {
  AnalyticsRepository,
  CallTranscript,
  TranscriptRepository
} from "../types.js";
import { redactPii } from "../privacy/redact-pii.js";
import {
  derivedMetricsExpireAt,
  rawTranscriptExpiresAt
} from "../privacy/retention.js";
import { aggregateCallMetrics } from "./aggregate-call-metrics.js";

export const persistTranscriptAnalytics = async (
  transcript: CallTranscript,
  analyticsRepository: AnalyticsRepository,
  transcriptRepository: TranscriptRepository,
  now = new Date()
): Promise<void> => {
  const redactedTranscript = {
    ...transcript,
    body: redactPii(transcript.body)
  };

  await transcriptRepository.insert({
    callId: transcript.id,
    accountId: transcript.accountId,
    body: redactedTranscript.body,
    createdAt: now,
    expiresAt: rawTranscriptExpiresAt(now)
  });

  await analyticsRepository.insert({
    callId: transcript.id,
    accountId: transcript.accountId,
    metrics: aggregateCallMetrics(redactedTranscript),
    processedAt: now,
    expiresAt: derivedMetricsExpireAt(now)
  });
};

