import type { TypingResult } from "../typing/types";

type Props = {
  items: TypingResult[];
};

export function History({ items }: Props) {
  return (
    <section className="history" aria-label="Recent results">
      <div className="sectionTitle">recent</div>
      {items.length === 0 ? (
        <div className="emptyHistory">No saved local results yet.</div>
      ) : (
        <div className="historyRows">
          {items.slice(0, 8).map((item) => (
            <div className="historyRow" key={item.id}>
              <span>{Math.round(item.wpm)} wpm</span>
              <span>{item.accuracy}%</span>
              <span>{item.modeLabel}</span>
              <span>{item.sentenceDifficulty ?? item.quoteDifficulty ?? ""}</span>
              <span>{new Date(item.createdAt).toLocaleDateString()}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
