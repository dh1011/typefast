import { calculateResult, getElapsedSeconds } from "./stats";
import type { TestConfig, TypingResult, TypingState } from "./types";
import { selectSentence } from "./sentences";
import { generateWords } from "./words";

const BUFFER_WORDS = 120;
const MIN_TIME_MODE_REMAINING_WORDS = 60;
const TIME_MODE_WORDS_TO_ADD = 80;

export function createInitialState(config: TestConfig): TypingState {
  const sentence = config.mode === "sentence" ? selectSentence(config) : null;
  const count = config.mode === "words" ? config.wordCount : BUFFER_WORDS;
  return {
    status: "idle",
    config,
    targetWords: sentence?.words ?? generateWords(count),
    sentence: sentence?.meta ?? null,
    activeWordIndex: 0,
    currentInput: "",
    submittedInputs: [],
    startedAt: null,
    endedAt: null,
    correctKeypresses: 0,
    incorrectKeypresses: 0,
    keypressBuckets: [],
    errorBuckets: [],
  };
}

export function restartTest(config: TestConfig): TypingState {
  return createInitialState(config);
}

function ensureActive(state: TypingState, now: number): TypingState {
  if (state.status !== "idle") return state;
  return {
    ...state,
    status: "active",
    startedAt: now,
    keypressBuckets: [0],
    errorBuckets: [0],
  };
}

function recordKeypress(state: TypingState, now: number, correct: boolean): TypingState {
  if (state.startedAt === null) return state;
  const bucketIndex = Math.max(0, Math.floor((now - state.startedAt) / 1000));
  const keypressBuckets = [...state.keypressBuckets];
  const errorBuckets = [...state.errorBuckets];

  while (keypressBuckets.length <= bucketIndex) keypressBuckets.push(0);
  while (errorBuckets.length <= bucketIndex) errorBuckets.push(0);

  keypressBuckets[bucketIndex] = (keypressBuckets[bucketIndex] ?? 0) + 1;
  if (!correct) errorBuckets[bucketIndex] = (errorBuckets[bucketIndex] ?? 0) + 1;

  return {
    ...state,
    keypressBuckets,
    errorBuckets,
    correctKeypresses: state.correctKeypresses + (correct ? 1 : 0),
    incorrectKeypresses: state.incorrectKeypresses + (correct ? 0 : 1),
  };
}

export function getActiveTargetWord(state: TypingState): string {
  return state.targetWords[state.activeWordIndex] ?? "";
}

function extendTimeModeWordsIfNeeded(state: TypingState): TypingState {
  if (state.config.mode !== "time") return state;
  const remainingWords = state.targetWords.length - state.activeWordIndex - 1;
  if (remainingWords > MIN_TIME_MODE_REMAINING_WORDS) return state;
  return {
    ...state,
    targetWords: [
      ...state.targetWords,
      ...generateWords(TIME_MODE_WORDS_TO_ADD),
    ],
  };
}

export function insertCharacter(
  state: TypingState,
  char: string,
  now: number,
): { state: TypingState; result: TypingResult | null } {
  if (state.status === "finished" || char.length === 0) {
    return { state, result: null };
  }

  if (char === " ") {
    return submitWord(state, now);
  }

  const activeState = ensureActive(state, now);
  const targetWord = getActiveTargetWord(activeState);
  const charIndex = activeState.currentInput.length;
  const correct = targetWord[charIndex] === char;
  const nextState = recordKeypress(
    {
      ...activeState,
      currentInput: activeState.currentInput + char,
    },
    now,
    correct,
  );

  const completedLastWord =
    (nextState.config.mode === "words" || nextState.config.mode === "sentence") &&
    nextState.activeWordIndex === nextState.targetWords.length - 1 &&
    nextState.currentInput === targetWord;

  if (completedLastWord) {
    return maybeFinish(
      {
        ...nextState,
        submittedInputs: [...nextState.submittedInputs, nextState.currentInput],
        currentInput: "",
      },
      now,
    );
  }

  return maybeFinish(nextState, now);
}

export function submitWord(
  state: TypingState,
  now: number,
): { state: TypingState; result: TypingResult | null } {
  if (state.status === "finished" || state.currentInput.length === 0) {
    return { state, result: null };
  }

  const activeState = ensureActive(state, now);
  const targetWord = getActiveTargetWord(activeState);
  const correct = activeState.currentInput === targetWord;
  const recorded = recordKeypress(activeState, now, correct);
  const submittedInputs = [...recorded.submittedInputs, recorded.currentInput];
  const atLastWord =
    (recorded.config.mode === "words" &&
      submittedInputs.length >= recorded.config.wordCount) ||
    (recorded.config.mode === "sentence" &&
      submittedInputs.length >= recorded.targetWords.length);

  const nextState: TypingState = {
    ...recorded,
    submittedInputs,
    currentInput: "",
    activeWordIndex: atLastWord
      ? recorded.activeWordIndex
      : recorded.activeWordIndex + 1,
  };

  return maybeFinish(extendTimeModeWordsIfNeeded(nextState), now);
}

export function deleteCharacter(state: TypingState): TypingState {
  if (state.status === "finished") return state;
  if (state.currentInput.length > 0) {
    return {
      ...state,
      currentInput: state.currentInput.slice(0, -1),
    };
  }
  if (state.submittedInputs.length === 0) return state;

  const submittedInputs = state.submittedInputs.slice(0, -1);
  const restoredInput = state.submittedInputs[state.submittedInputs.length - 1] ?? "";
  return {
    ...state,
    submittedInputs,
    currentInput: restoredInput,
    activeWordIndex: Math.max(0, state.activeWordIndex - 1),
  };
}

export function tick(
  state: TypingState,
  now: number,
): { state: TypingState; result: TypingResult | null } {
  return maybeFinish(state, now);
}

function maybeFinish(
  state: TypingState,
  now: number,
): { state: TypingState; result: TypingResult | null } {
  if (state.status !== "active") return { state, result: null };

  const timeFinished =
    state.config.mode === "time" &&
    getElapsedSeconds(state, now) >= state.config.durationSeconds;
  const wordsFinished =
    state.config.mode === "words" &&
    state.submittedInputs.length >= state.config.wordCount;
  const sentenceFinished =
    state.config.mode === "sentence" &&
    state.submittedInputs.length >= state.targetWords.length;

  if (!timeFinished && !wordsFinished && !sentenceFinished) return { state, result: null };

  const finishedState: TypingState = {
    ...state,
    status: "finished",
    endedAt: now,
  };
  return {
    state: finishedState,
    result: calculateResult(finishedState, now),
  };
}
