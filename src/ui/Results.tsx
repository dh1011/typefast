import { RotateCcw } from "lucide-react";
import type { TypingResult } from "../typing/types";
import { ResultGraph } from "./ResultGraph";

type Props = {
  result: TypingResult;
  onRestart: () => void;
};

export function Results({ result, onRestart }: Props) {
  const difficulty = result.sentenceDifficulty ?? result.quoteDifficulty;
  const source = result.sentenceSource ?? result.quoteSource;

  return (
    <section className="results" aria-label="Result">
      <ResultGraph chartData={result.chartData} />
      <div className="resultMetric primary">
        <span>wpm</span>
        <strong>{Math.round(result.wpm)}</strong>
      </div>
      <div className="resultMetric">
        <span>acc</span>
        <strong>{result.accuracy}%</strong>
      </div>
      <div className="resultMetric">
        <span>raw</span>
        <strong>{Math.round(result.rawWpm)}</strong>
      </div>
      <div className="resultMetric">
        <span>chars</span>
        <strong>
          {result.correctChars}/{result.incorrectChars}/{result.extraChars}/{result.missedChars}
        </strong>
      </div>
      <div className="resultMetric">
        <span>test</span>
        <strong>{result.modeLabel}</strong>
      </div>
      <div className="resultMetric">
        <span>time</span>
        <strong>{result.durationSeconds}s</strong>
      </div>
      {difficulty ? (
        <div className="resultMetric">
          <span>difficulty</span>
          <strong>{difficulty}</strong>
        </div>
      ) : null}
      {source ? (
        <div className="resultMetric sentenceSource">
          <span>source</span>
          <strong>{source}</strong>
        </div>
      ) : null}
      {!result.valid ? <div className="invalidNotice">too short to save</div> : null}
      <button type="button" className="resultRestart" onClick={onRestart}>
        <RotateCcw size={16} />
        restart
      </button>
    </section>
  );
}
