import type { CharacterStats, ChartData, TestConfig, TypingResult, TypingState } from "./types";
import { getSentenceLengthLabel } from "./sentences";

function roundTo2(value: number): number {
  return Math.round(value * 100) / 100;
}

export function getModeLabel(config: TestConfig): string {
  if (config.mode === "time") return `${config.durationSeconds}s`;
  if (config.mode === "words") return `${config.wordCount} words`;
  return `${getSentenceLengthLabel(config.sentenceLength)} · ${config.sentenceDifficulty}`;
}

export function getElapsedSeconds(state: TypingState, now: number): number {
  if (state.startedAt === null) return 0;
  const end = state.endedAt ?? now;
  return Math.max(0, (end - state.startedAt) / 1000);
}

export function getInputsForStats(state: TypingState): string[] {
  const inputs = [...state.submittedInputs];
  if (state.status === "active" && state.currentInput.length > 0) {
    inputs.push(state.currentInput);
  }
  if (state.status === "finished" && state.currentInput.length > 0) {
    inputs.push(state.currentInput);
  }
  return inputs;
}

export function countCharacters(
  targetWords: string[],
  inputWords: string[],
  includePartialLastWord: boolean,
): CharacterStats {
  let correctChars = 0;
  let incorrectChars = 0;
  let extraChars = 0;
  let missedChars = 0;
  let correctWordChars = 0;
  let correctSpaces = 0;
  let allTypedChars = 0;

  inputWords.forEach((inputWord, index) => {
    const targetWord = targetWords[index] ?? "";
    allTypedChars += inputWord.length;

    if (inputWord === targetWord) {
      correctChars += targetWord.length;
      correctWordChars += targetWord.length;
      if (index < inputWords.length - 1) correctSpaces++;
      return;
    }

    for (let charIndex = 0; charIndex < inputWord.length; charIndex++) {
      if (charIndex >= targetWord.length) {
        extraChars++;
      } else if (inputWord[charIndex] === targetWord[charIndex]) {
        correctChars++;
      } else {
        incorrectChars++;
      }
    }

    if (inputWord.length < targetWord.length) {
      const missing = targetWord.length - inputWord.length;
      const isLastInput = index === inputWords.length - 1;
      const typedPartCorrect =
        inputWord.length > 0 && targetWord.startsWith(inputWord);

      if (isLastInput && includePartialLastWord && typedPartCorrect) {
        correctWordChars += inputWord.length;
      } else {
        missedChars += missing;
      }
    }
  });

  return {
    correctChars,
    incorrectChars,
    extraChars,
    missedChars,
    correctWordChars,
    correctSpaces,
    allTypedChars,
  };
}

export function calculateLiveWpm(state: TypingState, now: number): number {
  const seconds = getElapsedSeconds(state, now);
  if (seconds <= 0) return 0;
  const inputWords = getInputsForStats(state);
  const chars = countCharacters(state.targetWords, inputWords, state.config.mode === "time");
  return Math.round(((chars.correctWordChars + chars.correctSpaces) * (60 / seconds)) / 5);
}

export function calculateResult(state: TypingState, now: number): TypingResult {
  const durationSeconds = roundTo2(getElapsedSeconds(state, now));
  const inputWords = getInputsForStats(state);
  const chars = countCharacters(
    state.targetWords,
    inputWords,
    state.config.mode === "time",
  );
  const safeDuration = Math.max(durationSeconds, 0.001);
  const wpm = roundTo2(((chars.correctWordChars + chars.correctSpaces) * (60 / safeDuration)) / 5);
  const submittedSpaces = Math.max(0, inputWords.length - 1);
  const rawWpm = roundTo2(((chars.allTypedChars + submittedSpaces) * (60 / safeDuration)) / 5);
  const totalKeypresses = state.correctKeypresses + state.incorrectKeypresses;
  const accuracy =
    totalKeypresses === 0
      ? 100
      : roundTo2((state.correctKeypresses / totalKeypresses) * 100);

  const raw: number[] = state.keypressBuckets.map((count) => Math.round((count / 5) * 60));
  const chartData: ChartData = {
    raw,
    wpm: state.keypressBuckets.map((count, index) => {
      const errors = state.errorBuckets[index] ?? 0;
      return Math.round((Math.max(0, count - errors) / 5) * 60);
    }),
    errors: state.errorBuckets,
  };

  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    wpm: Number.isFinite(wpm) ? wpm : 0,
    rawWpm: Number.isFinite(rawWpm) ? rawWpm : 0,
    accuracy,
    durationSeconds,
    correctChars: chars.correctChars,
    incorrectChars: chars.incorrectChars,
    extraChars: chars.extraChars,
    missedChars: chars.missedChars,
    mode: state.config.mode,
    modeLabel: getModeLabel(state.config),
    sentenceId: state.sentence?.id,
    sentenceSource: state.sentence?.source,
    sentenceLength: state.sentence?.length,
    sentenceDifficulty: state.sentence?.difficulty,
    createdAt: Date.now(),
    chartData,
    valid: durationSeconds >= 1,
  };
}
