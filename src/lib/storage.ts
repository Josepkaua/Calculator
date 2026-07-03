import AsyncStorage from '@react-native-async-storage/async-storage';

import type { HistoryEntry } from '@/types/calculator';

const HISTORY_KEY = 'calculator:history';
const MEMORY_KEY = 'calculator:memory';

export interface PersistedState {
  memory: number;
  history: HistoryEntry[];
}

export async function loadPersisted(): Promise<PersistedState> {
  try {
    const [historyRaw, memoryRaw] = await Promise.all([
      AsyncStorage.getItem(HISTORY_KEY),
      AsyncStorage.getItem(MEMORY_KEY),
    ]);
    return {
      memory: memoryRaw ? Number(memoryRaw) || 0 : 0,
      history: historyRaw ? (JSON.parse(historyRaw) as HistoryEntry[]) : [],
    };
  } catch {
    return { memory: 0, history: [] };
  }
}

export async function savePersisted(state: PersistedState): Promise<void> {
  try {
    await Promise.all([
      AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(state.history)),
      AsyncStorage.setItem(MEMORY_KEY, String(state.memory)),
    ]);
  } catch {
    // best-effort persistence; ignore failures
  }
}
