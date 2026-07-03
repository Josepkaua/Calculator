import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useCalculator } from '@/context/CalculatorContext';
import { colors } from '@/theme/colors';

export function Display() {
  const { state, openHistory } = useCalculator();
  const lastEntry = state.history[0];

  return (
    <View style={styles.container}>
      <View style={styles.indicatorRow}>
        <Text style={styles.indicator}>{state.angleMode.toUpperCase()}</Text>
        <Text style={styles.indicator}>M: {formatMemory(state.memory)}</Text>
        <Pressable onPress={openHistory} hitSlop={10}>
          <Ionicons name="time-outline" size={20} color={colors.textHistory} />
        </Pressable>
      </View>
      <Text style={styles.history} numberOfLines={1}>
        {lastEntry ? `${lastEntry.expression} =` : ' '}
      </Text>
      <Text style={styles.expression} numberOfLines={2}>
        {state.expression || ' '}
      </Text>
      <Text style={[styles.result, state.error && styles.resultError]} numberOfLines={1}>
        {state.error ?? state.result}
      </Text>
    </View>
  );
}

function formatMemory(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(4);
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.displayBg,
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
  },
  indicatorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  indicator: {
    color: colors.textHistory,
    fontSize: 12,
  },
  history: {
    color: colors.textHistory,
    fontSize: 13,
    textAlign: 'right',
    minHeight: 18,
  },
  expression: {
    color: colors.textExpr,
    fontSize: 18,
    textAlign: 'right',
    minHeight: 22,
  },
  result: {
    color: colors.textPrimary,
    fontSize: 34,
    fontWeight: '600',
    textAlign: 'right',
    marginTop: 4,
  },
  resultError: {
    color: colors.error,
    fontSize: 22,
  },
});
