export type AngleMode = 'deg' | 'rad';

export interface HistoryEntry {
  id: string;
  expression: string;
  result: string;
  timestamp: number;
}

export interface CalculatorState {
  expression: string;
  result: string;
  error: string | null;
  angleMode: AngleMode;
  memory: number;
  history: HistoryEntry[];
  isHistoryOpen: boolean;
  isConstantsOpen: boolean;
  hydrated: boolean;
}

export type CalculatorAction =
  | { type: 'INPUT_DIGIT'; digit: string }
  | { type: 'INPUT_OPERATOR'; operator: string }
  | { type: 'INPUT_PAREN'; paren: '(' | ')' }
  | { type: 'INPUT_RAW'; text: string }
  | { type: 'APPLY_FUNCTION'; name: string }
  | { type: 'INPUT_FACTORIAL' }
  | { type: 'INPUT_SYMBOL'; symbol: string }
  | { type: 'BACKSPACE' }
  | { type: 'CLEAR' }
  | { type: 'EQUALS' }
  | { type: 'PERCENT' }
  | { type: 'TOGGLE_ANGLE_MODE' }
  | { type: 'MEM_CLEAR' }
  | { type: 'MEM_ADD' }
  | { type: 'MEM_SUB' }
  | { type: 'MEM_RECALL' }
  | { type: 'RESTORE_FROM_HISTORY'; entry: HistoryEntry }
  | { type: 'CLEAR_HISTORY' }
  | { type: 'OPEN_HISTORY' }
  | { type: 'CLOSE_HISTORY' }
  | { type: 'OPEN_CONSTANTS' }
  | { type: 'CLOSE_CONSTANTS' }
  | { type: 'HYDRATE'; memory: number; history: HistoryEntry[] };
