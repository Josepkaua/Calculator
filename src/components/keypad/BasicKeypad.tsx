import { StyleSheet, View } from 'react-native';

import { useCalculator } from '@/context/CalculatorContext';

import { Key } from './Key';

export function BasicKeypad() {
  const { inputDigit, inputOperator, percent, clear, backspace, equals } = useCalculator();

  return (
    <View style={styles.grid}>
      <View style={styles.row}>
        <Key label="AC" variant="clear" onPress={clear} />
        <Key label="⌫" variant="clear" onPress={backspace} />
        <Key label="%" variant="op" onPress={percent} />
        <Key label="÷" variant="op" onPress={() => inputOperator('/')} />
      </View>
      <View style={styles.row}>
        <Key label="7" onPress={() => inputDigit('7')} />
        <Key label="8" onPress={() => inputDigit('8')} />
        <Key label="9" onPress={() => inputDigit('9')} />
        <Key label="×" variant="op" onPress={() => inputOperator('*')} />
      </View>
      <View style={styles.row}>
        <Key label="4" onPress={() => inputDigit('4')} />
        <Key label="5" onPress={() => inputDigit('5')} />
        <Key label="6" onPress={() => inputDigit('6')} />
        <Key label="−" variant="op" onPress={() => inputOperator('-')} />
      </View>
      <View style={styles.row}>
        <Key label="1" onPress={() => inputDigit('1')} />
        <Key label="2" onPress={() => inputDigit('2')} />
        <Key label="3" onPress={() => inputDigit('3')} />
        <Key label="+" variant="op" onPress={() => inputOperator('+')} />
      </View>
      <View style={styles.row}>
        <Key label="0" onPress={() => inputDigit('0')} flex={2} />
        <Key label="." onPress={() => inputDigit('.')} />
        <Key label="=" variant="eq" onPress={equals} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
});
