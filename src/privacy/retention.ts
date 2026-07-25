export const RAW_TRANSCRIPT_RETENTION_DAYS = 7;
export const DERIVED_METRICS_RETENTION_DAYS = 30;

export const addDays = (date: Date, days: number) =>
  new Date(date.getTime() + days * 24 * 60 * 60 * 1000);

export const rawTranscriptExpiresAt = (createdAt: Date) =>
  addDays(createdAt, RAW_TRANSCRIPT_RETENTION_DAYS);

export const derivedMetricsExpireAt = (createdAt: Date) =>
  addDays(createdAt, DERIVED_METRICS_RETENTION_DAYS);

