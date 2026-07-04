import { createContext, useContext, useEffect, useMemo, useReducer, useRef } from 'react';
import type { ReactNode } from 'react';

import { CalcError, evaluate, formatCalcResult, setAngleMode as setEngineAngleMode } from '@/lib/calcEngine';
import { formatResult } from '@/lib/formatNumber';
import { loadPersisted, savePersisted } from '@/lib/storage';
import type { CalculatorAction, CalculatorState, HistoryEntry } from '@/types/calculator';

const MAX_HISTORY = 50;
const TRAILING_OPERATOR = /[+\-*/]$/;

const initialState: CalculatorState = {
  expression: '',
  result: '0',
  error: null,
  angleMode: 'deg',
  memory: 0,
  history: [],
  isHistoryOpen: false,
  isConstantsOpen: false,
  hydrated: false,
};

function makeHistoryId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function evaluateSource(source: string) {
  return evaluate(source);
}

function evaluateAsNumber(source: string): number {
  const result = evaluateSource(source);
  if (result.kind !== 'number') {
    throw new CalcError('Operação não suportada para este tipo de resultado');
  }
  return result.value;
}

function reducer(state: CalculatorState, action: CalculatorAction): CalculatorState {
  switch (action.type) {
    case 'INPUT_DIGIT':
      return { ...state, expression: state.expression + action.digit, error: null };

    case 'INPUT_OPERATOR': {
      if (!state.expression) return state;
      const expr = TRAILING_OPERATOR.test(state.expression)
        ? state.expression.slice(0, -1)
        : state.expression;
      return { ...state, expression: expr + action.operator, error: null };
    }

    case 'INPUT_PAREN':
      return { ...state, expression: state.expression + action.paren, error: null };

    case 'INPUT_RAW':
      return { ...state, expression: state.expression + action.text, error: null };

    case 'APPLY_FUNCTION':
      return { ...state, expression: state.expression + action.name + '(', error: null };

    case 'INPUT_FACTORIAL':
      return { ...state, expression: state.expression + '!', error: null };

    case 'INPUT_SYMBOL':
      return { ...state, expression: state.expression + action.symbol, isConstantsOpen: false, error: null };

    case 'BACKSPACE':
      return { ...state, expression: state.expression.slice(0, -1), error: null };

    case 'CLEAR':
      return { ...state, expression: '', result: '0', error: null };

    case 'EQUALS': {
      try {
        const result = evaluateSource(state.expression);
        const formatted = formatCalcResult(result);
        const entry: HistoryEntry = {
          id: makeHistoryId(),
          expression: state.expression,
          result: formatted,
          timestamp: Date.now(),
        };
        return {
          ...state,
          expression: formatted,
          result: formatted,
          error: null,
          history: [entry, ...state.history].slice(0, MAX_HISTORY),
        };
      } catch (e) {
        return { ...state, error: e instanceof CalcError ? e.message : 'Erro' };
      }
    }

    case 'PERCENT': {
      if (!state.expression) return state;
      try {
        const value = evaluateAsNumber(state.expression);
        const formatted = formatResult(value / 100);
        return { ...state, expression: formatted, result: formatted, error: null };
      } catch (e) {
        return { ...state, error: e instanceof CalcError ? e.message : 'Erro' };
      }
    }

    case 'TOGGLE_ANGLE_MODE': {
      const angleMode = state.angleMode === 'deg' ? 'rad' : 'deg';
      setEngineAngleMode(angleMode);
      return { ...state, angleMode };
    }

    case 'MEM_CLEAR':
      return { ...state, memory: 0 };

    case 'MEM_ADD': {
      const source = state.expression || state.result;
      try {
        const value = evaluateAsNumber(source);
        return { ...state, memory: state.memory + value };
      } catch {
        return state;
      }
    }

    case 'MEM_SUB': {
      const source = state.expression || state.result;
      try {
        const value = evaluateAsNumber(source);
        return { ...state, memory: state.memory - value };
      } catch {
        return state;
      }
    }

    case 'MEM_RECALL':
      return { ...state, expression: state.expression + formatResult(state.memory), error: null };

    case 'RESTORE_FROM_HISTORY':
      return {
        ...state,
        expression: action.entry.result,
        result: action.entry.result,
        error: null,
        isHistoryOpen: false,
      };

    case 'CLEAR_HISTORY':
      return { ...state, history: [] };

    case 'OPEN_HISTORY':
      return { ...state, isHistoryOpen: true };
    case 'CLOSE_HISTORY':
      return { ...state, isHistoryOpen: false };
    case 'OPEN_CONSTANTS':
      return { ...state, isConstantsOpen: true };
    case 'CLOSE_CONSTANTS':
      return { ...state, isConstantsOpen: false };

    case 'HYDRATE':
      return { ...state, memory: action.memory, history: action.history, hydrated: true };

    default:
      return state;
  }
}

interface CalculatorContextValue {
  state: CalculatorState;
  inputDigit: (digit: string) => void;
  inputOperator: (operator: string) => void;
  inputParen: (paren: '(' | ')') => void;
  inputRaw: (text: string) => void;
  applyFunction: (name: string) => void;
  inputFactorial: () => void;
  inputSymbol: (symbol: string) => void;
  backspace: () => void;
  clear: () => void;
  equals: () => void;
  percent: () => void;
  toggleAngleMode: () => void;
  memClear: () => void;
  memAdd: () => void;
  memSub: () => void;
  memRecall: () => void;
  restoreFromHistory: (entry: HistoryEntry) => void;
  clearHistory: () => void;
  openHistory: () => void;
  closeHistory: () => void;
  openConstants: () => void;
  closeConstants: () => void;
}

const CalculatorContext = createContext<CalculatorContextValue | null>(null);

export function CalculatorProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const isFirstPersist = useRef(true);

  useEffect(() => {
    loadPersisted().then(({ memory, history }) => {
      dispatch({ type: 'HYDRATE', memory, history });
    });
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    if (isFirstPersist.current) {
      isFirstPersist.current = false;
      return;
    }
    savePersisted({ memory: state.memory, history: state.history });
  }, [state.hydrated, state.memory, state.history]);

  const value = useMemo<CalculatorContextValue>(
    () => ({
      state,
      inputDigit: (digit) => dispatch({ type: 'INPUT_DIGIT', digit }),
      inputOperator: (operator) => dispatch({ type: 'INPUT_OPERATOR', operator }),
      inputParen: (paren) => dispatch({ type: 'INPUT_PAREN', paren }),
      inputRaw: (text) => dispatch({ type: 'INPUT_RAW', text }),
      applyFunction: (name) => dispatch({ type: 'APPLY_FUNCTION', name }),
      inputFactorial: () => dispatch({ type: 'INPUT_FACTORIAL' }),
      inputSymbol: (symbol) => dispatch({ type: 'INPUT_SYMBOL', symbol }),
      backspace: () => dispatch({ type: 'BACKSPACE' }),
      clear: () => dispatch({ type: 'CLEAR' }),
      equals: () => dispatch({ type: 'EQUALS' }),
      percent: () => dispatch({ type: 'PERCENT' }),
      toggleAngleMode: () => dispatch({ type: 'TOGGLE_ANGLE_MODE' }),
      memClear: () => dispatch({ type: 'MEM_CLEAR' }),
      memAdd: () => dispatch({ type: 'MEM_ADD' }),
      memSub: () => dispatch({ type: 'MEM_SUB' }),
      memRecall: () => dispatch({ type: 'MEM_RECALL' }),
      restoreFromHistory: (entry) => dispatch({ type: 'RESTORE_FROM_HISTORY', entry }),
      clearHistory: () => dispatch({ type: 'CLEAR_HISTORY' }),
      openHistory: () => dispatch({ type: 'OPEN_HISTORY' }),
      closeHistory: () => dispatch({ type: 'CLOSE_HISTORY' }),
      openConstants: () => dispatch({ type: 'OPEN_CONSTANTS' }),
      closeConstants: () => dispatch({ type: 'CLOSE_CONSTANTS' }),
    }),
    [state]
  );

  return <CalculatorContext.Provider value={value}>{children}</CalculatorContext.Provider>;
}

export function useCalculator(): CalculatorContextValue {
  const ctx = useContext(CalculatorContext);
  if (!ctx) throw new Error('useCalculator must be used within a CalculatorProvider');
  return ctx;
}
