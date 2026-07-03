import { math } from '@/lib/calcEngine';

export type UnitCategoryKey = 'length' | 'mass' | 'energy' | 'temperature';

interface UnitDef {
  key: string;
  label: string;
  mathUnit: string;
}

interface UnitCategory {
  label: string;
  units: UnitDef[];
}

export const UNIT_CATEGORIES: Record<UnitCategoryKey, UnitCategory> = {
  length: {
    label: 'Comprimento',
    units: [
      { key: 'm', label: 'Metro (m)', mathUnit: 'm' },
      { key: 'km', label: 'Quilômetro (km)', mathUnit: 'km' },
      { key: 'cm', label: 'Centímetro (cm)', mathUnit: 'cm' },
      { key: 'mm', label: 'Milímetro (mm)', mathUnit: 'mm' },
      { key: 'mi', label: 'Milha (mi)', mathUnit: 'mi' },
      { key: 'ft', label: 'Pé (ft)', mathUnit: 'ft' },
      { key: 'in', label: 'Polegada (in)', mathUnit: 'in' },
    ],
  },
  mass: {
    label: 'Massa',
    units: [
      { key: 'kg', label: 'Quilograma (kg)', mathUnit: 'kg' },
      { key: 'g', label: 'Grama (g)', mathUnit: 'g' },
      { key: 'lb', label: 'Libra (lb)', mathUnit: 'lbm' },
      { key: 'oz', label: 'Onça (oz)', mathUnit: 'oz' },
      { key: 't', label: 'Tonelada (t)', mathUnit: 'tonne' },
    ],
  },
  energy: {
    label: 'Energia',
    units: [
      { key: 'J', label: 'Joule (J)', mathUnit: 'J' },
      { key: 'kJ', label: 'Quilojoule (kJ)', mathUnit: 'kJ' },
      { key: 'cal', label: 'Caloria (cal)', mathUnit: 'cal' },
      { key: 'kcal', label: 'Quilocaloria (kcal)', mathUnit: 'kcal' },
      { key: 'kWh', label: 'Quilowatt-hora (kWh)', mathUnit: 'kWh' },
      { key: 'eV', label: 'Elétron-volt (eV)', mathUnit: 'eV' },
    ],
  },
  temperature: {
    label: 'Temperatura',
    units: [
      { key: 'C', label: 'Celsius (°C)', mathUnit: 'degC' },
      { key: 'F', label: 'Fahrenheit (°F)', mathUnit: 'degF' },
      { key: 'K', label: 'Kelvin (K)', mathUnit: 'K' },
    ],
  },
};

export function convertUnit(
  value: number,
  category: UnitCategoryKey,
  fromKey: string,
  toKey: string
): number {
  const cat = UNIT_CATEGORIES[category];
  const from = cat.units.find((u) => u.key === fromKey);
  const to = cat.units.find((u) => u.key === toKey);
  if (!from || !to) throw new Error('Unidade inválida');
  return math.unit(value, from.mathUnit).toNumber(to.mathUnit);
}
