import { FlatList, Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { useCalculator } from '@/context/CalculatorContext';
import { SCIENTIFIC_CONSTANTS } from '@/lib/constants';
import { colors } from '@/theme/colors';

export function ConstantsModal() {
  const { state, closeConstants, inputSymbol } = useCalculator();

  return (
    <Modal
      visible={state.isConstantsOpen}
      animationType="slide"
      transparent
      onRequestClose={closeConstants}>
      <Pressable style={styles.backdrop} onPress={closeConstants}>
        <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
          <Text style={styles.title}>Constantes científicas</Text>
          <FlatList
            data={SCIENTIFIC_CONSTANTS}
            keyExtractor={(item) => item.symbol}
            style={styles.list}
            renderItem={({ item }) => (
              <Pressable style={styles.item} onPress={() => inputSymbol(item.symbol)}>
                <Text style={styles.itemLabel}>{item.label}</Text>
                <Text style={styles.itemValue}>{item.value}</Text>
              </Pressable>
            )}
          />
          <Pressable style={styles.closeButton} onPress={closeConstants}>
            <Text style={styles.closeLabel}>Fechar</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.calcBg,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 18,
    maxHeight: '70%',
  },
  title: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  list: {
    marginBottom: 12,
  },
  item: {
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  itemLabel: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '600',
  },
  itemValue: {
    color: colors.textHistory,
    fontSize: 13,
    marginTop: 2,
  },
  closeButton: {
    backgroundColor: colors.fnBg,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  closeLabel: {
    color: colors.textExpr,
    fontWeight: '600',
  },
});
