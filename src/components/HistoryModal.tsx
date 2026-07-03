import { FlatList, Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { useCalculator } from '@/context/CalculatorContext';
import { colors } from '@/theme/colors';
import type { HistoryEntry } from '@/types/calculator';

export function HistoryModal() {
  const { state, closeHistory, restoreFromHistory, clearHistory } = useCalculator();

  return (
    <Modal
      visible={state.isHistoryOpen}
      animationType="slide"
      transparent
      onRequestClose={closeHistory}>
      <Pressable style={styles.backdrop} onPress={closeHistory}>
        <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
          <View style={styles.header}>
            <Text style={styles.title}>Histórico</Text>
            <Pressable onPress={clearHistory} hitSlop={8}>
              <Text style={styles.clearLabel}>Limpar</Text>
            </Pressable>
          </View>
          <FlatList
            data={state.history}
            keyExtractor={(item) => item.id}
            style={styles.list}
            ListEmptyComponent={<Text style={styles.empty}>Nenhum cálculo ainda.</Text>}
            renderItem={({ item }: { item: HistoryEntry }) => (
              <Pressable style={styles.item} onPress={() => restoreFromHistory(item)}>
                <Text style={styles.itemExpression} numberOfLines={1}>
                  {item.expression}
                </Text>
                <Text style={styles.itemResult}>= {item.result}</Text>
              </Pressable>
            )}
          />
          <Pressable style={styles.closeButton} onPress={closeHistory}>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '700',
  },
  clearLabel: {
    color: colors.fnBgActive,
    fontSize: 14,
  },
  list: {
    marginBottom: 12,
  },
  empty: {
    color: colors.textHistory,
    textAlign: 'center',
    paddingVertical: 24,
  },
  item: {
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  itemExpression: {
    color: colors.textHistory,
    fontSize: 13,
  },
  itemResult: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '600',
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
