export type CallTranscript = {
  id: string;
  accountId: string;
  durationSeconds: number;
  body: string;
  startedAt: Date;
};

export type Sentiment = "positive" | "neutral" | "negative";

export type CallMetrics = {
  durationSeconds: number;
  sentiment: Sentiment;
  topics: string[];
};

export type TranscriptAnalyticsRecord = {
  callId: string;
  accountId: string;
  metrics: CallMetrics;
  processedAt: Date;
  expiresAt?: Date;
};

export type StoredTranscriptRecord = {
  callId: string;
  accountId: string;
  body: string;
  createdAt: Date;
  expiresAt?: Date;
};

export interface AnalyticsRepository {
  insert(record: TranscriptAnalyticsRecord): Promise<void>;
}

export interface TranscriptRepository {
  insert(record: StoredTranscriptRecord): Promise<void>;
  deleteExpired(cutoff: Date): Promise<number>;
}

