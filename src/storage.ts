import {
  defaultConfig,
  type SentenceDifficulty,
  type SentenceLength,
  type TestConfig,
  type TestMode,
  type TypingResult,
} from "./typing/types";

const configKey = "typefast.config";
const historyKey = "typefast.history";
const modes: TestMode[] = ["sentence", "time", "words"];
const sentenceDifficulties: SentenceDifficulty[] = ["easy", "hard"];
const sentenceLengths: SentenceLength[] = ["all", "short", "medium", "long"];

type StoredConfig = Omit<Partial<TestConfig>, "mode"> & {
  mode?: TestMode | "quote";
  quoteDifficulty?: SentenceDifficulty;
  quoteLength?: SentenceLength;
};

function normalizeConfig(config: StoredConfig | null): TestConfig {
  const next = {
    ...defaultConfig,
    ...config,
  };
  const storedMode = config?.mode;
  const mode: TestMode =
    storedMode === "quote"
      ? "sentence"
      : modes.includes(storedMode as TestMode)
        ? (storedMode as TestMode)
        : defaultConfig.mode;
  const sentenceDifficulty = config?.sentenceDifficulty ?? config?.quoteDifficulty ?? defaultConfig.sentenceDifficulty;
  const sentenceLength = config?.sentenceLength ?? config?.quoteLength ?? defaultConfig.sentenceLength;

  return {
    mode,
    durationSeconds: [15, 30, 60].includes(next.durationSeconds)
      ? next.durationSeconds
      : defaultConfig.durationSeconds,
    wordCount: [25, 50].includes(next.wordCount)
      ? next.wordCount
      : defaultConfig.wordCount,
    sentenceDifficulty: sentenceDifficulties.includes(sentenceDifficulty)
      ? sentenceDifficulty
      : defaultConfig.sentenceDifficulty,
    sentenceLength: sentenceLengths.includes(sentenceLength)
      ? sentenceLength
      : defaultConfig.sentenceLength,
  };
}

export function loadConfig(): TestConfig {
  try {
    const parsed = JSON.parse(localStorage.getItem(configKey) ?? "null") as StoredConfig | null;
    return normalizeConfig(parsed);
  } catch {
    return defaultConfig;
  }
}

export function saveConfig(config: TestConfig): void {
  localStorage.setItem(configKey, JSON.stringify(config));
}

export function loadHistory(): TypingResult[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(historyKey) ?? "[]");
    return Array.isArray(parsed) ? (parsed as TypingResult[]) : [];
  } catch {
    return [];
  }
}

export function saveHistory(history: TypingResult[]): void {
  localStorage.setItem(historyKey, JSON.stringify(history.slice(0, 50)));
}
