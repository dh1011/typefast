import sentenceData from "./sentences.json";
import type { SentenceDifficulty, SentenceLength, SentenceMeta, TestConfig } from "./types";

type RawSentence = {
  id: number;
  text: string;
};

type SentenceData = {
  text: string;
};

type SelectedSentence = {
  words: string[];
  meta: SentenceMeta;
};

const sentences: RawSentence[] = (sentenceData as SentenceData[]).map((sentence, index) => ({
  ...sentence,
  id: index + 1,
}));

function collapseWhitespace(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

export function normalizeSentenceText(text: string, difficulty: SentenceDifficulty): string {
  const normalized = collapseWhitespace(text.replace(/…/g, "..."));
  if (difficulty === "hard") return normalized;
  return collapseWhitespace(normalized.toLowerCase().replace(/[^a-z0-9]+/g, " "));
}

export function splitSentenceWords(text: string, difficulty: SentenceDifficulty): string[] {
  const normalized = normalizeSentenceText(text, difficulty);
  return normalized.length === 0 ? [] : normalized.split(" ");
}

export function getSentenceLengthLabel(length: SentenceLength): string {
  return length === "all" ? "all sentences" : `${length} sentence`;
}

function getSentenceLength(sentence: RawSentence): Exclude<SentenceLength, "all"> {
  const length = sentence.text.length;
  if (length <= 150) return "short";
  if (length <= 190) return "medium";
  return "long";
}

function getPool(length: SentenceLength): RawSentence[] {
  if (length === "all") return sentences;
  return sentences.filter((sentence) => getSentenceLength(sentence) === length);
}

export function selectSentence(config: TestConfig, random = Math.random): SelectedSentence {
  const pool = getPool(config.sentenceLength);
  const fallbackPool = pool.length > 0 ? pool : sentences;
  const sentence = fallbackPool[Math.floor(random() * fallbackPool.length)];
  if (sentence === undefined) {
    return {
      words: ["sentence"],
      meta: {
        id: 0,
        length: "short",
        difficulty: config.sentenceDifficulty,
      },
    };
  }
  const length = getSentenceLength(sentence);

  return {
    words: splitSentenceWords(sentence.text, config.sentenceDifficulty),
    meta: {
      id: sentence.id,
      length,
      difficulty: config.sentenceDifficulty,
    },
  };
}
