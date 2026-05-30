import {
  forwardRef,
  memo,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { RotateCcw } from "lucide-react";
import type { TypingState } from "../typing/types";

const WORDS_AFTER_ACTIVE = 70;

type Props = {
  state: TypingState;
  live: {
    elapsed: number;
    remaining: number | null;
    wpm: number;
  };
  onText: (text: string) => void;
  onBackspace: () => void;
  onRestart: () => void;
};

export const TypingTest = forwardRef<HTMLTextAreaElement, Props>(function TypingTest(
  { state, live, onText, onBackspace, onRestart },
  ref,
) {
  const wordsRef = useRef<HTMLDivElement | null>(null);
  const [lineStartIndex, setLineStartIndex] = useState(0);

  useLayoutEffect(() => {
    if (state.activeWordIndex === 0 || state.status === "idle") {
      setLineStartIndex(0);
      return;
    }

    if (state.activeWordIndex < lineStartIndex) {
      setLineStartIndex(state.activeWordIndex);
      return;
    }

    const wordsEl = wordsRef.current;
    if (!wordsEl) return;

    const firstWord = wordsEl.querySelector<HTMLElement>(".word");
    const activeWord = wordsEl.querySelector<HTMLElement>(".word.active");
    if (!firstWord || !activeWord) return;

    const activeTop = activeWord.offsetTop;
    const wordElements = Array.from(
      wordsEl.querySelectorAll<HTMLElement>(".word"),
    );
    const lineTops = Array.from(
      new Set(wordElements.map((wordEl) => wordEl.offsetTop)),
    ).sort((a, b) => a - b);
    const activeLineIndex = lineTops.findIndex(
      (top) => Math.abs(top - activeTop) <= 1,
    );

    if (activeLineIndex <= 1) return;

    const previousLineTop = lineTops[activeLineIndex - 1];
    const firstOnPreviousLine = wordElements.find(
      (wordEl) => Math.abs(wordEl.offsetTop - previousLineTop) <= 1,
    );
    const nextStart = Number(firstOnPreviousLine?.dataset["wordIndex"]);
    if (Number.isFinite(nextStart) && nextStart > lineStartIndex) {
      setLineStartIndex(nextStart);
    }
  }, [lineStartIndex, state.activeWordIndex, state.status]);

  const renderedWords = useMemo(
    () => {
      const startIndex = Math.min(lineStartIndex, state.activeWordIndex);
      const endIndex = Math.min(
        state.targetWords.length,
        state.activeWordIndex + WORDS_AFTER_ACTIVE,
      );
      return state.targetWords.slice(startIndex, endIndex).map((word, offset) => {
        const index = startIndex + offset;
        return {
        id: `${index}-${word}`,
        index,
        word,
        input:
          index === state.activeWordIndex
            ? state.currentInput
            : state.submittedInputs[index],
        active: index === state.activeWordIndex,
        typed: index < state.activeWordIndex,
        };
      });
    },
    [
      state.activeWordIndex,
      state.currentInput,
      lineStartIndex,
      state.submittedInputs,
      state.targetWords,
    ],
  );

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Backspace") {
      event.preventDefault();
      onBackspace();
    }
    if (event.key === "Tab") {
      event.preventDefault();
      onRestart();
    }
  }

  function onInput(event: FormEvent<HTMLTextAreaElement>) {
    const value = event.currentTarget.value;
    if (value.length > 0) {
      onText(value);
      event.currentTarget.value = "";
    }
  }

  return (
    <div className="typingTest">
      <div className="liveStats">
        <span>
          {live.remaining === null
            ? `${Math.floor(live.elapsed)}s`
            : `${Math.ceil(live.remaining)}s`}
        </span>
        <span>{live.wpm} wpm</span>
        <span>{state.status}</span>
      </div>

      <div className="words" aria-label="Typing words" ref={wordsRef}>
        {renderedWords.map(({ id, index, word, input, active, typed }) => (
          <Word
            key={id}
            index={index}
            word={word}
            input={input}
            active={active}
            typed={typed}
          />
        ))}
      </div>

      <textarea
        ref={ref}
        className="typingInput"
        defaultValue=""
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        aria-label="Typing input"
        onInput={onInput}
        onKeyDown={onKeyDown}
      />

      <button className="restartButton" type="button" onClick={onRestart}>
        <RotateCcw size={16} />
        restart
      </button>
    </div>
  );
});

const Word = memo(function Word({
  index,
  word,
  input,
  active,
  typed,
}: {
  index: number;
  word: string;
  input?: string;
  active: boolean;
  typed: boolean;
}) {
  const value = input ?? "";
  const chars = [...word];
  const extra = value.slice(word.length);

  return (
    <span
      className={`word ${active ? "active" : ""} ${typed ? "typed" : ""}`}
      data-word-index={index}
    >
      {chars.map((char, index) => {
        const typedChar = value[index];
        const className =
          typedChar === undefined ? "" : typedChar === char ? "correct" : "incorrect";
        return (
          <span key={`${char}-${index}`} className={className}>
            {char}
          </span>
        );
      })}
      {extra ? <span className="extra">{extra}</span> : null}
      {active ? (
        <span
          className="caret"
          style={{ transform: `translateX(${Math.min(value.length, word.length) * 0.62}em)` }}
        />
      ) : null}
    </span>
  );
});
