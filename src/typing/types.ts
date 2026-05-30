export type TestMode = "sentence" | "time" | "words";
export type DurationSeconds = 15 | 30 | 60;
export type WordCount = 25 | 50;
export type SentenceDifficulty = "easy" | "hard";
export type SentenceLength = "all" | "short" | "medium" | "long";
export type TestStatus = "idle" | "active" | "finished";

export type TestConfig = {
  mode: TestMode;
  durationSeconds: DurationSeconds;
  wordCount: WordCount;
  sentenceDifficulty: SentenceDifficulty;
  sentenceLength: SentenceLength;
};

export type SentenceMeta = {
  id: number;
  source: string;
  length: Exclude<SentenceLength, "all">;
  difficulty: SentenceDifficulty;
};

export type ChartData = {
  wpm: number[];
  raw: number[];
  errors: number[];
};

export type TypingState = {
  status: TestStatus;
  config: TestConfig;
  targetWords: string[];
  sentence: SentenceMeta | null;
  activeWordIndex: number;
  currentInput: string;
  submittedInputs: string[];
  startedAt: number | null;
  endedAt: number | null;
  correctKeypresses: number;
  incorrectKeypresses: number;
  keypressBuckets: number[];
  errorBuckets: number[];
};

export type CharacterStats = {
  correctChars: number;
  incorrectChars: number;
  extraChars: number;
  missedChars: number;
  correctWordChars: number;
  correctSpaces: number;
  allTypedChars: number;
};

export type TypingResult = {
  id: string;
  wpm: number;
  rawWpm: number;
  accuracy: number;
  durationSeconds: number;
  correctChars: number;
  incorrectChars: number;
  extraChars: number;
  missedChars: number;
  mode: TestMode;
  modeLabel: string;
  sentenceId?: number;
  sentenceSource?: string;
  sentenceLength?: Exclude<SentenceLength, "all">;
  sentenceDifficulty?: SentenceDifficulty;
  quoteId?: number;
  quoteSource?: string;
  quoteLength?: Exclude<SentenceLength, "all">;
  quoteDifficulty?: SentenceDifficulty;
  createdAt: number;
  chartData: ChartData;
  valid: boolean;
};

export const defaultConfig: TestConfig = {
  mode: "sentence",
  durationSeconds: 30,
  wordCount: 50,
  sentenceDifficulty: "easy",
  sentenceLength: "all",
};
