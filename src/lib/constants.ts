export interface ScientificConstant {
  symbol: string;
  label: string;
  value: string;
}

export const SCIENTIFIC_CONSTANTS: ScientificConstant[] = [
  { symbol: 'pi', label: 'π — Pi', value: '3.14159265...' },
  { symbol: 'e', label: 'e — Número de Euler', value: '2.71828182...' },
  { symbol: 'c', label: 'c — Velocidade da luz', value: '299792458 m/s' },
  { symbol: 'g', label: 'g — Gravidade padrão', value: '9.80665 m/s²' },
  { symbol: 'h', label: 'h — Constante de Planck', value: '6.62607015×10⁻³⁴ J·s' },
  { symbol: 'Na', label: 'Nₐ — Número de Avogadro', value: '6.02214076×10²³ /mol' },
];
