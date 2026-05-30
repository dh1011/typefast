import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Github, RotateCcw } from "lucide-react";
import { deleteCharacter, insertCharacter, restartTest, tick } from "../typing/engine";
import { calculateLiveWpm, getElapsedSeconds } from "../typing/stats";
import { defaultConfig, type TestConfig, type TypingResult, type TypingState } from "../typing/types";
import { loadConfig, loadHistory, saveConfig, saveHistory } from "../storage";
import { ConfigBar } from "../ui/ConfigBar";
import { History } from "../ui/History";
import { Results } from "../ui/Results";
import { TypingTest } from "../ui/TypingTest";

export function App() {
  const [config, setConfig] = useState<TestConfig>(() => loadConfig());
  const [state, setState] = useState<TypingState>(() => restartTest(loadConfig()));
  const [result, setResult] = useState<TypingResult | null>(null);
  const [history, setHistory] = useState<TypingResult[]>(() => loadHistory());
  const [now, setNow] = useState(() => performance.now());
  const [liveWpm, setLiveWpm] = useState(0);
  const testRef = useRef<HTMLTextAreaElement | null>(null);
  const handledStartedAtRef = useRef<number | null>(null);
  const liveNowRef = useRef(now);

  useEffect(() => {
    saveConfig(config);
  }, [config]);

  useEffect(() => {
    if (state.status !== "active") return;
    const id = window.setInterval(() => {
      const nextNow = performance.now();
      liveNowRef.current = nextNow;
      setNow(nextNow);
      setState((current) => {
        setLiveWpm(calculateLiveWpm(current, nextNow));
        const next = tick(current, nextNow);
        if (next.result) {
          recordResult(next.result, next.state.startedAt);
        }
        return next.state;
      });
    }, 250);
    return () => window.clearInterval(id);
  }, [state.status]);

  const reset = useCallback(
    (nextConfig = config) => {
      setConfig(nextConfig);
      setState(restartTest(nextConfig));
      setResult(null);
      setLiveWpm(0);
      handledStartedAtRef.current = null;
      setNow(performance.now());
      window.setTimeout(() => testRef.current?.focus(), 0);
    },
    [config],
  );

  const updateConfig = useCallback(
    (nextConfig: TestConfig) => {
      reset(nextConfig);
    },
    [reset],
  );

  const recordResult = useCallback((nextResult: TypingResult | null, startedAt: number | null) => {
    if (!nextResult) return;
    if (startedAt !== null && handledStartedAtRef.current === startedAt) return;
    handledStartedAtRef.current = startedAt;
    setResult(nextResult);
    if (nextResult.valid) {
      setHistory((items) => {
        const updated = [nextResult, ...items].slice(0, 50);
        saveHistory(updated);
        return updated;
      });
    }
  }, []);

  const handleText = useCallback(
    (text: string) => {
      const time = performance.now();
      liveNowRef.current = time;
      setState((current) => {
        let nextState = current;
        let nextResult: TypingResult | null = null;
        for (const char of text) {
          const next = insertCharacter(nextState, char, time);
          nextState = next.state;
          nextResult = next.result ?? nextResult;
          if (nextState.status === "finished") break;
        }
        recordResult(nextResult, nextState.startedAt);
        return nextState;
      });
    },
    [recordResult],
  );

  const handleBackspace = useCallback(() => {
    setState((current) => deleteCharacter(current));
  }, []);

  const live = useMemo(() => {
    const elapsed = getElapsedSeconds(state, liveNowRef.current);
    const remaining =
      config.mode === "time"
        ? Math.max(0, config.durationSeconds - elapsed)
        : null;
    return {
      elapsed,
      remaining,
      wpm: state.status === "idle" ? 0 : liveWpm,
    };
  }, [config, liveWpm, now, state]);

  return (
    <main className="appShell">
      <header className="topBar">
        <div>
          <div className="brand">typefast</div>
          <div className="subtitle">Fast, focused typing practice</div>
        </div>
        <div className="topActions">
          <a
            className="githubLink"
            href="https://github.com/dh1011/typefast"
            target="_blank"
            rel="noreferrer"
            aria-label="Open dh1011/typefast on GitHub"
          >
            <Github size={18} />
            <span>dh1011/typefast</span>
          </a>
          <button className="iconButton" type="button" onClick={() => reset()} aria-label="Restart test">
            <RotateCcw size={18} />
          </button>
        </div>
      </header>

      <ConfigBar config={config} onChange={updateConfig} disabled={state.status === "active"} />

      <section className="testPanel" onClick={() => testRef.current?.focus()}>
        <TypingTest
          ref={testRef}
          state={state}
          live={live}
          onText={handleText}
          onBackspace={handleBackspace}
          onRestart={() => reset()}
        />
      </section>

      {result ? <Results result={result} onRestart={() => reset()} /> : null}
      <History items={history} />
    </main>
  );
}

export { defaultConfig };
