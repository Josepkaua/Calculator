export type FormulaSubject = 'fisica' | 'calculo' | 'quimica' | 'circuitos';

export interface FormulaVariable {
  key: string;
  label: string;
  unit: string;
}

export interface Formula {
  id: string;
  label: string;
  subject: FormulaSubject;
  expression: string;
  variables: FormulaVariable[];
  solve: Partial<Record<string, (values: Record<string, number>) => number>>;
}

export const SUBJECT_LABELS: Record<FormulaSubject, string> = {
  fisica: 'Física',
  calculo: 'Cálculo',
  quimica: 'Química',
  circuitos: 'Circuitos',
};

const GAS_CONSTANT = 8.314; // J/(mol*K)

export const FORMULAS: Formula[] = [
  {
    id: 'mruv',
    label: 'MRUV — Velocidade',
    subject: 'fisica',
    expression: 'v = v0 + a·t',
    variables: [
      { key: 'v', label: 'Velocidade final (v)', unit: 'm/s' },
      { key: 'v0', label: 'Velocidade inicial (v0)', unit: 'm/s' },
      { key: 'a', label: 'Aceleração (a)', unit: 'm/s²' },
      { key: 't', label: 'Tempo (t)', unit: 's' },
    ],
    solve: {
      v: ({ v0, a, t }) => v0 + a * t,
      v0: ({ v, a, t }) => v - a * t,
      a: ({ v, v0, t }) => (v - v0) / t,
      t: ({ v, v0, a }) => (v - v0) / a,
    },
  },
  {
    id: 'newton2',
    label: '2ª Lei de Newton',
    subject: 'fisica',
    expression: 'F = m·a',
    variables: [
      { key: 'F', label: 'Força (F)', unit: 'N' },
      { key: 'm', label: 'Massa (m)', unit: 'kg' },
      { key: 'a', label: 'Aceleração (a)', unit: 'm/s²' },
    ],
    solve: {
      F: ({ m, a }) => m * a,
      m: ({ F, a }) => F / a,
      a: ({ F, m }) => F / m,
    },
  },
  {
    id: 'energia-cinetica',
    label: 'Energia Cinética',
    subject: 'fisica',
    expression: 'Ec = ½·m·v²',
    variables: [
      { key: 'Ec', label: 'Energia cinética (Ec)', unit: 'J' },
      { key: 'm', label: 'Massa (m)', unit: 'kg' },
      { key: 'v', label: 'Velocidade (v)', unit: 'm/s' },
    ],
    solve: {
      Ec: ({ m, v }) => 0.5 * m * v * v,
      m: ({ Ec, v }) => (2 * Ec) / (v * v),
      v: ({ Ec, m }) => Math.sqrt((2 * Ec) / m),
    },
  },
  {
    id: 'energia-potencial',
    label: 'Energia Potencial Gravitacional',
    subject: 'fisica',
    expression: 'Ep = m·g·h',
    variables: [
      { key: 'Ep', label: 'Energia potencial (Ep)', unit: 'J' },
      { key: 'm', label: 'Massa (m)', unit: 'kg' },
      { key: 'g', label: 'Gravidade (g)', unit: 'm/s²' },
      { key: 'h', label: 'Altura (h)', unit: 'm' },
    ],
    solve: {
      Ep: ({ m, g, h }) => m * g * h,
      m: ({ Ep, g, h }) => Ep / (g * h),
      g: ({ Ep, m, h }) => Ep / (m * h),
      h: ({ Ep, m, g }) => Ep / (m * g),
    },
  },
  {
    id: 'derivada-potencia',
    label: 'Derivada (regra da potência): d/dx xⁿ',
    subject: 'calculo',
    expression: "y' = n·xⁿ⁻¹",
    variables: [
      { key: 'n', label: 'Expoente (n)', unit: '' },
      { key: 'x', label: 'Ponto (x)', unit: '' },
      { key: 'dydx', label: "Derivada no ponto (y')", unit: '' },
    ],
    solve: {
      dydx: ({ n, x }) => n * Math.pow(x, n - 1),
      x: ({ n, dydx }) => Math.pow(dydx / n, 1 / (n - 1)),
    },
  },
  {
    id: 'integral-potencia',
    label: 'Integral definida (regra da potência): ∫xⁿdx',
    subject: 'calculo',
    expression: 'I = (bⁿ⁺¹ − aⁿ⁺¹) / (n+1)',
    variables: [
      { key: 'n', label: 'Expoente (n, ≠ −1)', unit: '' },
      { key: 'a', label: 'Limite inferior (a)', unit: '' },
      { key: 'b', label: 'Limite superior (b)', unit: '' },
      { key: 'integral', label: 'Valor da integral (I)', unit: '' },
    ],
    solve: {
      integral: ({ n, a, b }) => (Math.pow(b, n + 1) - Math.pow(a, n + 1)) / (n + 1),
    },
  },
  {
    id: 'gas-ideal',
    label: 'Lei dos Gases Ideais',
    subject: 'quimica',
    expression: 'P·V = n·R·T',
    variables: [
      { key: 'P', label: 'Pressão (P)', unit: 'Pa' },
      { key: 'V', label: 'Volume (V)', unit: 'm³' },
      { key: 'n', label: 'Quantidade (n)', unit: 'mol' },
      { key: 'T', label: 'Temperatura (T)', unit: 'K' },
    ],
    solve: {
      P: ({ V, n, T }) => (n * GAS_CONSTANT * T) / V,
      V: ({ P, n, T }) => (n * GAS_CONSTANT * T) / P,
      n: ({ P, V, T }) => (P * V) / (GAS_CONSTANT * T),
      T: ({ P, V, n }) => (P * V) / (GAS_CONSTANT * n),
    },
  },
  {
    id: 'molaridade',
    label: 'Molaridade',
    subject: 'quimica',
    expression: 'M = n / V',
    variables: [
      { key: 'M', label: 'Molaridade (M)', unit: 'mol/L' },
      { key: 'n', label: 'Quantidade de matéria (n)', unit: 'mol' },
      { key: 'V', label: 'Volume (V)', unit: 'L' },
    ],
    solve: {
      M: ({ n, V }) => n / V,
      n: ({ M, V }) => M * V,
      V: ({ M, n }) => n / M,
    },
  },
  {
    id: 'mol-massa',
    label: 'Massa ↔ Mol',
    subject: 'quimica',
    expression: 'n = m / MM',
    variables: [
      { key: 'n', label: 'Quantidade de matéria (n)', unit: 'mol' },
      { key: 'm', label: 'Massa (m)', unit: 'g' },
      { key: 'MM', label: 'Massa molar (MM)', unit: 'g/mol' },
    ],
    solve: {
      n: ({ m, MM }) => m / MM,
      m: ({ n, MM }) => n * MM,
      MM: ({ m, n }) => m / n,
    },
  },
  {
    id: 'ohm',
    label: 'Lei de Ohm',
    subject: 'circuitos',
    expression: 'V = R·I',
    variables: [
      { key: 'V', label: 'Tensão (V)', unit: 'V' },
      { key: 'R', label: 'Resistência (R)', unit: 'Ω' },
      { key: 'I', label: 'Corrente (I)', unit: 'A' },
    ],
    solve: {
      V: ({ R, I }) => R * I,
      R: ({ V, I }) => V / I,
      I: ({ V, R }) => V / R,
    },
  },
  {
    id: 'potencia-eletrica',
    label: 'Potência Elétrica',
    subject: 'circuitos',
    expression: 'P = V·I',
    variables: [
      { key: 'P', label: 'Potência (P)', unit: 'W' },
      { key: 'V', label: 'Tensão (V)', unit: 'V' },
      { key: 'I', label: 'Corrente (I)', unit: 'A' },
    ],
    solve: {
      P: ({ V, I }) => V * I,
      V: ({ P, I }) => P / I,
      I: ({ P, V }) => P / V,
    },
  },
  {
    id: 'resistores-serie',
    label: 'Resistores em Série',
    subject: 'circuitos',
    expression: 'Req = R1 + R2',
    variables: [
      { key: 'Req', label: 'Resistência equivalente (Req)', unit: 'Ω' },
      { key: 'R1', label: 'Resistência 1 (R1)', unit: 'Ω' },
      { key: 'R2', label: 'Resistência 2 (R2)', unit: 'Ω' },
    ],
    solve: {
      Req: ({ R1, R2 }) => R1 + R2,
      R1: ({ Req, R2 }) => Req - R2,
      R2: ({ Req, R1 }) => Req - R1,
    },
  },
];
