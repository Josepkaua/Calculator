import { StyleSheet, View } from 'react-native';

import { useCalculator } from '@/context/CalculatorContext';

import { Key } from './Key';

export function MemoryRow() {
  const { memClear, memRecall, memAdd, memSub } = useCalculator();

  return (
    <View style={styles.row}>
      <Key label="MC" variant="mem" fontSize={14} onPress={memClear} />
      <Key label="MR" variant="mem" fontSize={14} onPress={memRecall} />
      <Key label="M+" variant="mem" fontSize={14} onPress={memAdd} />
      <Key label="M−" variant="mem" fontSize={14} onPress={memSub} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
});
