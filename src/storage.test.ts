import { beforeEach, describe, expect, it } from "vitest";
import { loadConfig, loadHistory, saveHistory } from "./storage";

describe("storage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("loads old configs without sentence fields", () => {
    localStorage.setItem(
      "typefast.config",
      JSON.stringify({ mode: "words", durationSeconds: 15, wordCount: 25 }),
    );

    expect(loadConfig()).toMatchObject({
      mode: "words",
      durationSeconds: 15,
      wordCount: 25,
      sentenceDifficulty: "easy",
      sentenceLength: "all",
    });
  });

  it("migrates old quote configs to sentence configs", () => {
    localStorage.setItem(
      "typefast.config",
      JSON.stringify({
        mode: "quote",
        quoteDifficulty: "hard",
        quoteLength: "medium",
      }),
    );

    expect(loadConfig()).toMatchObject({
      mode: "sentence",
      sentenceDifficulty: "hard",
      sentenceLength: "medium",
    });
  });

  it("loads old history without sentence metadata", () => {
    saveHistory([
      {
        id: "old",
        wpm: 60,
        rawWpm: 60,
        accuracy: 100,
        durationSeconds: 30,
        correctChars: 10,
        incorrectChars: 0,
        extraChars: 0,
        missedChars: 0,
        mode: "words",
        modeLabel: "25 words",
        createdAt: 1,
        chartData: { wpm: [], raw: [], errors: [] },
        valid: true,
      },
    ]);

    expect(loadHistory()[0]?.sentenceDifficulty).toBeUndefined();
  });
});
