const DECIMALS = 10;
const MAX_ABS = 1e15;
const MIN_ABS = 1e-9;

export function formatResult(value: number): string {
  if (!Number.isFinite(value)) return 'Erro';
  if (value === 0) return '0';

  const abs = Math.abs(value);
  if (abs >= MAX_ABS || abs < MIN_ABS) {
    return value.toExponential(6).replace(/e\+?(-?)(\d+)/, 'e$1$2');
  }

  const factor = 10 ** DECIMALS;
  const rounded = Math.round(value * factor) / factor;
  return String(rounded);
}
