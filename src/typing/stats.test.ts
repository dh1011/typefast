import { describe, expect, it } from "vitest";
import { calculateResult, countCharacters } from "./stats";
import type { TypingState } from "./types";

function state(overrides: Partial<TypingState>): TypingState {
  return {
    status: "finished",
    config: {
      mode: "words",
      durationSeconds: 30,
      wordCount: 25,
      sentenceDifficulty: "easy",
      sentenceLength: "all",
    },
    targetWords: ["cat", "dog"],
    sentence: null,
    activeWordIndex: 1,
    currentInput: "",
    submittedInputs: ["cat", "dog"],
    startedAt: 0,
    endedAt: 2000,
    correctKeypresses: 8,
    incorrectKeypresses: 0,
    keypressBuckets: [4, 4],
    errorBuckets: [0, 0],
    ...overrides,
  };
}

describe("typing stats", () => {
  it("produces 100% accuracy for perfect input", () => {
    const result = calculateResult(state({}), 2000);
    expect(result.accuracy).toBe(100);
  });

  it("counts incorrect, extra, and missed characters separately", () => {
    const chars = countCharacters(["cat", "dog", "tree"], ["cut", "dogs", "tr"], false);
    expect(chars.incorrectChars).toBe(1);
    expect(chars.extraChars).toBe(1);
    expect(chars.missedChars).toBe(2);
  });

  it("uses five-character word units for WPM", () => {
    const result = calculateResult(state({}), 2000);
    expect(result.wpm).toBe(42);
  });

  it("includes incorrect and extra typed characters in raw WPM", () => {
    const result = calculateResult(
      state({
        targetWords: ["cat"],
        submittedInputs: ["catxx"],
        correctKeypresses: 3,
        incorrectKeypresses: 2,
      }),
      2000,
    );
    expect(result.rawWpm).toBe(30);
  });

  it("uses per-second keypress buckets for chart WPM instead of final total input", () => {
    const result = calculateResult(
      state({
        keypressBuckets: [10, 5],
        errorBuckets: [2, 0],
      }),
      2000,
    );

    expect(result.chartData.raw).toEqual([120, 60]);
    expect(result.chartData.wpm).toEqual([96, 60]);
    expect(result.chartData.errors).toEqual([2, 0]);
  });

  it("labels sentence mode and includes sentence metadata", () => {
    const result = calculateResult(
      state({
        config: {
          mode: "sentence",
          durationSeconds: 30,
          wordCount: 25,
          sentenceDifficulty: "hard",
          sentenceLength: "short",
        },
        sentence: { id: 7, source: "Example", length: "short", difficulty: "hard" },
      }),
      2000,
    );

    expect(result.modeLabel).toBe("short sentence · hard");
    expect(result.sentenceId).toBe(7);
    expect(result.sentenceSource).toBe("Example");
    expect(result.sentenceLength).toBe("short");
    expect(result.sentenceDifficulty).toBe("hard");
  });
});
