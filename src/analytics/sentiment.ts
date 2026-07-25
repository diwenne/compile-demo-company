import type { Sentiment } from "../types.js";

const positiveWords = new Set(["great", "helpful", "resolved", "love"]);
const negativeWords = new Set(["broken", "frustrated", "missing", "risk"]);

export const detectSentiment = (text: string): Sentiment => {
  const words = text.toLowerCase().match(/[a-z]+/g) ?? [];
  const score = words.reduce((total, word) => {
    if (positiveWords.has(word)) return total + 1;
    if (negativeWords.has(word)) return total - 1;
    return total;
  }, 0);

  if (score > 0) return "positive";
  if (score < 0) return "negative";
  return "neutral";
};

