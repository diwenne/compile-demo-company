import type {
  AnalyticsRepository,
  CallTranscript,
  TranscriptRepository
} from "../types.js";
import { aggregateCallMetrics } from "./aggregate-call-metrics.js";

export const persistTranscript = async (
  transcript: CallTranscript,
  analyticsRepository: AnalyticsRepository,
  transcriptRepository: TranscriptRepository,
  now = new Date()
): Promise<void> => {
  await transcriptRepository.insert({
    callId: transcript.id,
    accountId: transcript.accountId,
    body: transcript.body,
    createdAt: now
  });

  await analyticsRepository.insert({
    callId: transcript.id,
    accountId: transcript.accountId,
    metrics: aggregateCallMetrics(transcript),
    processedAt: now
  });
};

