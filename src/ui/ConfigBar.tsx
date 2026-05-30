import type { SentenceDifficulty, SentenceLength, TestConfig } from "../typing/types";

type Props = {
  config: TestConfig;
  disabled: boolean;
  onChange: (config: TestConfig) => void;
};

const timeOptions = [15, 30, 60] as const;
const wordOptions = [25, 50] as const;
const sentenceLengthOptions: { label: string; value: SentenceLength }[] = [
  { label: "all", value: "all" },
  { label: "short", value: "short" },
  { label: "medium", value: "medium" },
  { label: "long", value: "long" },
];
const sentenceDifficultyOptions: SentenceDifficulty[] = ["easy", "hard"];

export function ConfigBar({ config, disabled, onChange }: Props) {
  return (
    <nav className="configBar" aria-label="Test configuration">
      <div className="segment">
        <button
          type="button"
          className={config.mode === "sentence" ? "active" : ""}
          disabled={disabled}
          onClick={() => onChange({ ...config, mode: "sentence" })}
        >
          sentence
        </button>
        <button
          type="button"
          className={config.mode === "time" ? "active" : ""}
          disabled={disabled}
          onClick={() => onChange({ ...config, mode: "time" })}
        >
          time
        </button>
        <button
          type="button"
          className={config.mode === "words" ? "active" : ""}
          disabled={disabled}
          onClick={() => onChange({ ...config, mode: "words" })}
        >
          words
        </button>
      </div>
      {config.mode === "sentence" ? (
        <>
          <div className="segment">
            {sentenceLengthOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                className={config.sentenceLength === option.value ? "active" : ""}
                disabled={disabled}
                onClick={() => onChange({ ...config, sentenceLength: option.value })}
              >
                {option.label}
              </button>
            ))}
          </div>
          <div className="segment">
            {sentenceDifficultyOptions.map((difficulty) => (
              <button
                key={difficulty}
                type="button"
                className={config.sentenceDifficulty === difficulty ? "active" : ""}
                disabled={disabled}
                onClick={() => onChange({ ...config, sentenceDifficulty: difficulty })}
              >
                {difficulty}
              </button>
            ))}
          </div>
        </>
      ) : config.mode === "time" ? (
        <div className="segment">
          {timeOptions.map((seconds) => (
            <button
              key={seconds}
              type="button"
              className={config.durationSeconds === seconds ? "active" : ""}
              disabled={disabled}
              onClick={() => onChange({ ...config, durationSeconds: seconds })}
            >
              {seconds}s
            </button>
          ))}
        </div>
      ) : (
        <div className="segment">
          {wordOptions.map((count) => (
            <button
              key={count}
              type="button"
              className={config.wordCount === count ? "active" : ""}
              disabled={disabled}
              onClick={() => onChange({ ...config, wordCount: count })}
            >
              {count}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
