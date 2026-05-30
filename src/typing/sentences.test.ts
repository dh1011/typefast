import { describe, expect, it } from "vitest";
import { normalizeSentenceText, splitSentenceWords } from "./sentences";

describe("sentence helpers", () => {
  it("normalizes easy sentences to lowercase alphanumeric words", () => {
    expect(normalizeSentenceText("Hello, WORLD! 42...", "easy")).toBe("hello world 42");
  });

  it("preserves case and punctuation for hard sentences", () => {
    expect(splitSentenceWords("Hello, WORLD!", "hard")).toEqual(["Hello,", "WORLD!"]);
  });
});
