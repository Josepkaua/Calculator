import { all, create } from 'mathjs';
import type { Complex, Matrix } from 'mathjs';

import { formatResult } from '@/lib/formatNumber';
import type { AngleMode } from '@/types/calculator';

export const math = create(all, {});

const IMAG_EPSILON = 1e-12;

let angleMode: AngleMode = 'deg';

export function setAngleMode(mode: AngleMode) {
  angleMode = mode;
}

export function getAngleMode(): AngleMode {
  return angleMode;
}

const toRad = (x: number) => (angleMode === 'deg' ? (x * Math.PI) / 180 : x);
const fromRad = (x: number) => (angleMode === 'deg' ? (x * 180) / Math.PI : x);

math.import(
  {
    sin: (x: number) => Math.sin(toRad(x)),
    cos: (x: number) => Math.cos(toRad(x)),
    tan: (x: number) => Math.tan(toRad(x)),
    asin: (x: number) => fromRad(Math.asin(x)),
    acos: (x: number) => fromRad(Math.acos(x)),
    atan: (x: number) => fromRad(Math.atan(x)),
  },
  { override: true }
);

// Scientific constants as plain numeric symbols (pi and e are mathjs built-ins already).
math.import(
  {
    c: 299792458, // speed of light, m/s
    g: 9.80665, // standard gravity, m/s^2
    h: 6.62607015e-34, // Planck constant, J*s
    Na: 6.02214076e23, // Avogadro's number, 1/mol
  },
  { override: true }
);

/**
 * The keypad inserts "log(" for base-10 log and "ln(" for natural log
 * (matching the reference prototype). mathjs's own `log` is natural log,
 * so translate the surface syntax before evaluating. Order matters: convert
 * typed "log(" to "log10(" first, then typed "ln(" to "log(".
 */
function toMathjsSyntax(expression: string): string {
  return expression.replace(/log\(/g, 'log10(').replace(/ln\(/g, 'log(');
}

export class CalcError extends Error {}

export type CalcResult =
  | { kind: 'number'; value: number }
  | { kind: 'complex'; value: Complex }
  | { kind: 'matrix'; value: Matrix };

export function evaluate(expression: string): CalcResult {
  const trimmed = expression.trim();
  if (!trimmed) {
    throw new CalcError('Expressão vazia');
  }
  let raw: unknown;
  try {
    raw = math.evaluate(toMathjsSyntax(trimmed));
  } catch {
    throw new CalcError('Expressão inválida');
  }

  const type = math.typeOf(raw);

  if (type === 'Complex') {
    const complex = raw as Complex;
    if (Math.abs(complex.im) < IMAG_EPSILON) {
      return numberResult(complex.re);
    }
    return { kind: 'complex', value: complex };
  }

  if (type === 'Matrix' || type === 'DenseMatrix' || type === 'SparseMatrix' || Array.isArray(raw)) {
    const matrix = Array.isArray(raw) ? math.matrix(raw) : (raw as Matrix);
    return { kind: 'matrix', value: matrix };
  }

  const value =
    typeof raw === 'object' && raw !== null && 'toNumber' in raw
      ? (raw as { toNumber: () => number }).toNumber()
      : Number(raw);
  return numberResult(value);
}

function numberResult(value: number): CalcResult {
  if (typeof value !== 'number' || Number.isNaN(value) || !Number.isFinite(value)) {
    throw new CalcError('Resultado inválido');
  }
  return { kind: 'number', value };
}

export function formatCalcResult(result: CalcResult): string {
  switch (result.kind) {
    case 'number':
      return formatResult(result.value);
    case 'complex': {
      const re = Math.round(result.value.re * 1e10) / 1e10;
      const im = Math.round(result.value.im * 1e10) / 1e10;
      return math.complex(re, im).toString();
    }
    case 'matrix':
      return result.value.toString();
  }
}
