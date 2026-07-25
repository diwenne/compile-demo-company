import type { CallMetrics, CallTranscript } from "../types.js";
import { detectSentiment } from "./sentiment.js";

const knownTopics = ["billing", "migration", "onboarding", "reliability"];

export const aggregateCallMetrics = (
  transcript: CallTranscript
): CallMetrics => ({
  durationSeconds: transcript.durationSeconds,
  sentiment: detectSentiment(transcript.body),
  topics: knownTopics.filter((topic) =>
    transcript.body.toLowerCase().includes(topic)
  )
});

