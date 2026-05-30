import type { ChartData } from "../typing/types";

type Props = {
  chartData: ChartData;
};

const WIDTH = 640;
const HEIGHT = 180;
const PADDING = {
  top: 18,
  right: 18,
  bottom: 28,
  left: 34,
};

function pointsFor(values: number[], maxValue: number): string {
  if (values.length === 0) return "";

  const plotWidth = WIDTH - PADDING.left - PADDING.right;
  const plotHeight = HEIGHT - PADDING.top - PADDING.bottom;
  const divisor = Math.max(values.length - 1, 1);

  return values
    .map((value, index) => {
      const x = PADDING.left + (index / divisor) * plotWidth;
      const y = PADDING.top + plotHeight - (value / maxValue) * plotHeight;
      return `${round(x)},${round(y)}`;
    })
    .join(" ");
}

function round(value: number): number {
  return Math.round(value * 100) / 100;
}

export function ResultGraph({ chartData }: Props) {
  const wpm = chartData.wpm.filter(Number.isFinite);
  const raw = chartData.raw.filter(Number.isFinite);
  const errors = chartData.errors.filter(Number.isFinite);
  const maxSpeed = Math.max(10, ...wpm, ...raw);
  const yMid = PADDING.top + (HEIGHT - PADDING.top - PADDING.bottom) / 2;
  const yBottom = HEIGHT - PADDING.bottom;
  const pointCount = Math.max(wpm.length, raw.length, errors.length);
  const hasGraphData = pointCount > 0;
  const plotWidth = WIDTH - PADDING.left - PADDING.right;
  const errorDivisor = Math.max(pointCount - 1, 1);

  return (
    <div className="resultGraph" aria-label="WPM over time">
      <div className="resultGraphHeader">
        <span>pace</span>
        <div className="resultGraphLegend" aria-hidden="true">
          <span className="legendWpm">wpm</span>
          <span className="legendRaw">raw</span>
          <span className="legendErrors">errors</span>
        </div>
      </div>
      <svg className="resultGraphSvg" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img">
        <title>Typing pace over time</title>
        <line className="resultGraphGrid" x1={PADDING.left} x2={WIDTH - PADDING.right} y1={PADDING.top} y2={PADDING.top} />
        <line className="resultGraphGrid" x1={PADDING.left} x2={WIDTH - PADDING.right} y1={yMid} y2={yMid} />
        <line className="resultGraphGrid" x1={PADDING.left} x2={WIDTH - PADDING.right} y1={yBottom} y2={yBottom} />
        <text className="resultGraphAxis" x={PADDING.left - 8} y={PADDING.top + 4} textAnchor="end">
          {Math.ceil(maxSpeed)}
        </text>
        <text className="resultGraphAxis" x={PADDING.left - 8} y={yBottom + 4} textAnchor="end">
          0
        </text>
        {hasGraphData ? (
          <>
            <polyline className="resultGraphLine raw" points={pointsFor(raw, maxSpeed)} />
            <polyline className="resultGraphLine wpm" points={pointsFor(wpm, maxSpeed)} />
            {errors.map((count, index) => {
              if (count <= 0) return null;
              const x = PADDING.left + (index / errorDivisor) * plotWidth;
              const barHeight = Math.min(34, 7 + count * 5);
              return (
                <rect
                  className="resultGraphError"
                  height={barHeight}
                  key={`${index}-${count}`}
                  rx="2"
                  width="5"
                  x={round(x - 2.5)}
                  y={round(yBottom - barHeight)}
                />
              );
            })}
          </>
        ) : (
          <text className="resultGraphEmpty" x={WIDTH / 2} y={HEIGHT / 2} textAnchor="middle">
            no graph data
          </text>
        )}
      </svg>
    </div>
  );
}
