import { describe, expect, it } from "vitest";
import {
  createInitialState,
  deleteCharacter,
  insertCharacter,
  submitWord,
  tick,
} from "./engine";
import type { TestConfig, TypingState } from "./types";

const config: TestConfig = {
  mode: "words",
  durationSeconds: 30,
  wordCount: 25,
  sentenceDifficulty: "easy",
  sentenceLength: "all",
};

function withWords(words: string[], nextConfig: TestConfig = config): TypingState {
  return {
    ...createInitialState(nextConfig),
    config: nextConfig,
    targetWords: words,
    sentence:
      nextConfig.mode === "sentence"
        ? { id: 1, source: "Test", length: "short", difficulty: nextConfig.sentenceDifficulty }
        : null,
  };
}

describe("typing engine", () => {
  it("starts on the first keypress", () => {
    const result = insertCharacter(withWords(["cat"]), "c", 1000);
    expect(result.state.status).toBe("active");
    expect(result.state.startedAt).toBe(1000);
  });

  it("tracks correct and incorrect characters", () => {
    let state = withWords(["cat"]);
    state = insertCharacter(state, "c", 1000).state;
    state = insertCharacter(state, "x", 1100).state;
    expect(state.correctKeypresses).toBe(1);
    expect(state.incorrectKeypresses).toBe(1);
  });

  it("submits a word with space", () => {
    let state = withWords(["cat", "dog"]);
    state = insertCharacter(state, "c", 1000).state;
    state = insertCharacter(state, "a", 1100).state;
    state = insertCharacter(state, "t", 1200).state;
    state = insertCharacter(state, " ", 1300).state;
    expect(state.submittedInputs).toEqual(["cat"]);
    expect(state.activeWordIndex).toBe(1);
  });

  it("ignores empty-space input", () => {
    const state = withWords(["cat"]);
    const next = insertCharacter(state, " ", 1000);
    expect(next.state).toBe(state);
  });

  it("restores the previous word on backspace when current input is empty", () => {
    let state = withWords(["cat", "dog"]);
    state = submitWord({ ...state, status: "active", startedAt: 1000, currentInput: "cat" }, 1300).state;
    state = deleteCharacter(state);
    expect(state.activeWordIndex).toBe(0);
    expect(state.currentInput).toBe("cat");
    expect(state.submittedInputs).toEqual([]);
  });

  it("finishes word mode when the last target word is completed", () => {
    let state = withWords(Array.from({ length: 25 }, () => "a"));
    for (let i = 0; i < 24; i++) {
      state = insertCharacter(state, "a", 1000 + i * 100).state;
      state = submitWord(state, 1050 + i * 100).state;
    }
    const next = insertCharacter(state, "a", 4000);
    expect(next.state.status).toBe("finished");
    expect(next.result?.valid).toBe(true);
  });

  it("starts sentence mode on the first keypress", () => {
    const sentenceConfig: TestConfig = { ...config, mode: "sentence" };
    const result = insertCharacter(withWords(["hello"], sentenceConfig), "h", 1000);
    expect(result.state.status).toBe("active");
    expect(result.state.startedAt).toBe(1000);
  });

  it("finishes sentence mode when the final sentence word is completed", () => {
    const sentenceConfig: TestConfig = { ...config, mode: "sentence" };
    let state = withWords(["hello", "world"], sentenceConfig);
    state = insertCharacter(state, "h", 1000).state;
    state = insertCharacter(state, "e", 1100).state;
    state = insertCharacter(state, "l", 1200).state;
    state = insertCharacter(state, "l", 1300).state;
    state = insertCharacter(state, "o", 1400).state;
    state = submitWord(state, 1500).state;
    state = insertCharacter(state, "w", 2000).state;
    state = insertCharacter(state, "o", 2100).state;
    state = insertCharacter(state, "r", 2200).state;
    state = insertCharacter(state, "l", 2300).state;
    const next = insertCharacter(state, "d", 2400);
    expect(next.state.status).toBe("finished");
    expect(next.state.targetWords).toEqual(["hello", "world"]);
    expect(next.result?.sentenceId).toBe(1);
  });

  it("does not append words after sentence completion", () => {
    const sentenceConfig: TestConfig = { ...config, mode: "sentence" };
    let state = withWords(["a"], sentenceConfig);
    const next = insertCharacter(state, "a", 1000);
    expect(next.state.status).toBe("finished");
    expect(next.state.targetWords).toEqual(["a"]);
  });

  it("finishes time mode at the selected duration", () => {
    const timeConfig: TestConfig = { ...config, mode: "time", durationSeconds: 15, wordCount: 50 };
    let state = createInitialState(timeConfig);
    state = insertCharacter(state, "a", 1000).state;
    const next = tick(state, 16000);
    expect(next.state.status).toBe("finished");
    expect(next.result?.durationSeconds).toBe(15);
  });

  it("adds more target words in time mode when the buffer runs low", () => {
    const timeConfig: TestConfig = { ...config, mode: "time", durationSeconds: 60, wordCount: 50 };
    let state = {
      ...createInitialState(timeConfig),
      targetWords: Array.from({ length: 62 }, () => "a"),
    };

    state = insertCharacter(state, "a", 1000).state;
    state = submitWord(state, 1100).state;

    expect(state.targetWords.length).toBeGreaterThan(62);
    expect(state.activeWordIndex).toBe(1);
  });
});
