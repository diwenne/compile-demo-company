const EMAIL = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi;
const PHONE =
  /(?<!\d)(?:\+?1[-.\s]?)?(?:\(\d{3}\)|\d{3})[-.\s]?\d{3}[-.\s]?\d{4}\b/g;

export const redactPii = (text: string) =>
  text.replace(EMAIL, "[REDACTED EMAIL]").replace(PHONE, "[REDACTED PHONE]");
