import type { TranscriptRepository } from "../types.js";

export const deleteExpiredTranscripts = (
  repository: TranscriptRepository,
  now = new Date()
) => repository.deleteExpired(now);

