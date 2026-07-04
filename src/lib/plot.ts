import { math } from '@/lib/calcEngine';

const Y_OUTLIER_LIMIT = 1e6;

export interface PlotPoint {
  x: number;
  y: number | null;
}

export function sampleFunction(
  expr: string,
  xMin: number,
  xMax: number,
  samples: number
): PlotPoint[] {
  const points: PlotPoint[] = [];
  const step = (xMax - xMin) / (samples - 1);

  for (let i = 0; i < samples; i++) {
    const x = xMin + step * i;
    let y: number | null;
    try {
      const raw = math.evaluate(expr, { x });
      const value = typeof raw === 'number' ? raw : Number(raw);
      y = Number.isFinite(value) && Math.abs(value) <= Y_OUTLIER_LIMIT ? value : null;
    } catch {
      y = null;
    }
    points.push({ x, y });
  }

  return points;
}

/**
 * Trims to the 5th-95th percentile (not raw min/max) so a handful of
 * near-asymptote spikes (e.g. tan(x) close to pi/2) don't blow out the
 * visible range for the rest of an otherwise well-behaved curve.
 */
export function computeYRange(points: PlotPoint[]): [number, number] {
  const ys = points.map((p) => p.y).filter((y): y is number => y !== null);
  if (ys.length === 0) return [-10, 10];

  const sorted = [...ys].sort((a, b) => a - b);
  const lowIndex = Math.floor(sorted.length * 0.05);
  const highIndex = Math.min(sorted.length - 1, Math.ceil(sorted.length * 0.95));
  let min = sorted[lowIndex];
  let max = sorted[highIndex];
  if (min === max) {
    min -= 1;
    max += 1;
  }
  const padding = (max - min) * 0.15;
  return [min - padding, max + padding];
}

export function toSvgPath(
  points: PlotPoint[],
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  width: number,
  height: number
): string {
  const toPx = (x: number) => ((x - xMin) / (xMax - xMin)) * width;
  const toPy = (y: number) => height - ((y - yMin) / (yMax - yMin)) * height;

  // A jump much larger than the visible y-range (e.g. across an asymptote like
  // tan(x)) should break the line instead of drawing a near-vertical connector,
  // even though both samples are individually finite/in-range.
  const visibleRange = yMax - yMin || 1;
  const breakThreshold = visibleRange * 3;

  let path = '';
  let drawing = false;
  let prevY: number | null = null;
  for (const p of points) {
    if (p.y === null) {
      drawing = false;
      prevY = null;
      continue;
    }
    if (prevY !== null && Math.abs(p.y - prevY) > breakThreshold) {
      drawing = false;
    }
    const px = toPx(p.x);
    const py = toPy(p.y);
    path += drawing ? `L ${px.toFixed(2)} ${py.toFixed(2)} ` : `M ${px.toFixed(2)} ${py.toFixed(2)} `;
    drawing = true;
    prevY = p.y;
  }
  return path.trim();
}
