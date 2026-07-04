import { StyleSheet, View } from 'react-native';

import { useCalculator } from '@/context/CalculatorContext';

import { BasicKeypad } from './BasicKeypad';
import { Key } from './Key';

export function ScientificKeypad() {
  const { applyFunction, inputParen, inputRaw, inputFactorial, inputSymbol, toggleAngleMode, openConstants, state } =
    useCalculator();

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Key label="sin" variant="fn" fontSize={14} onPress={() => applyFunction('sin')} />
        <Key label="cos" variant="fn" fontSize={14} onPress={() => applyFunction('cos')} />
        <Key label="tan" variant="fn" fontSize={14} onPress={() => applyFunction('tan')} />
        <Key label="log" variant="fn" fontSize={14} onPress={() => applyFunction('log')} />
        <Key label="ln" variant="fn" fontSize={14} onPress={() => applyFunction('ln')} />
      </View>
      <View style={styles.row}>
        <Key label="xʸ" variant="fn" fontSize={14} onPress={() => inputRaw('^')} />
        <Key label="√" variant="fn" fontSize={14} onPress={() => applyFunction('sqrt')} />
        <Key label="(" variant="fn" fontSize={14} onPress={() => inputParen('(')} />
        <Key label=")" variant="fn" fontSize={14} onPress={() => inputParen(')')} />
        <Key label="π" variant="fn" fontSize={14} onPress={() => inputSymbol('pi')} />
      </View>
      <View style={styles.row}>
        <Key label="n!" variant="fn" fontSize={14} onPress={inputFactorial} />
        <Key
          label={state.angleMode === 'deg' ? 'DEG' : 'RAD'}
          variant="fnActive"
          fontSize={14}
          onPress={toggleAngleMode}
        />
        <Key label="Constantes" variant="fn" fontSize={12} flex={2} onPress={openConstants} />
      </View>
      <View style={styles.row}>
        <Key label="i" variant="fn" fontSize={14} onPress={() => inputRaw('i')} />
        <Key label="[" variant="fn" fontSize={14} onPress={() => inputRaw('[')} />
        <Key label="]" variant="fn" fontSize={14} onPress={() => inputRaw(']')} />
        <Key label="," variant="fn" fontSize={14} onPress={() => inputRaw(',')} />
      </View>
      <BasicKeypad />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
});
