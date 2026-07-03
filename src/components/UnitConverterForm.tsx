import { Ionicons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { convertUnit, UNIT_CATEGORIES, type UnitCategoryKey } from '@/lib/unitConversions';
import { colors } from '@/theme/colors';

const CATEGORY_KEYS = Object.keys(UNIT_CATEGORIES) as UnitCategoryKey[];

export function UnitConverterForm() {
  const [category, setCategory] = useState<UnitCategoryKey>('length');
  const units = UNIT_CATEGORIES[category].units;
  const [fromKey, setFromKey] = useState(units[0].key);
  const [toKey, setToKey] = useState(units[1]?.key ?? units[0].key);
  const [inputText, setInputText] = useState('1');

  function selectCategory(next: UnitCategoryKey) {
    setCategory(next);
    const nextUnits = UNIT_CATEGORIES[next].units;
    setFromKey(nextUnits[0].key);
    setToKey(nextUnits[1]?.key ?? nextUnits[0].key);
  }

  const output = useMemo(() => {
    const value = Number(inputText.replace(',', '.'));
    if (Number.isNaN(value)) return null;
    try {
      return convertUnit(value, category, fromKey, toKey);
    } catch {
      return null;
    }
  }, [inputText, category, fromKey, toKey]);

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
        {CATEGORY_KEYS.map((key) => (
          <Pressable
            key={key}
            onPress={() => selectCategory(key)}
            style={[styles.chip, category === key && styles.chipActive]}>
            <Text style={[styles.chipLabel, category === key && styles.chipLabelActive]}>
              {UNIT_CATEGORIES[key].label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <TextInput
        value={inputText}
        onChangeText={setInputText}
        keyboardType="numeric"
        style={styles.input}
        placeholder="Valor"
        placeholderTextColor={colors.textHistory}
      />

      <Text style={styles.sectionLabel}>De</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
        {units.map((u) => (
          <Pressable
            key={u.key}
            onPress={() => setFromKey(u.key)}
            style={[styles.chip, fromKey === u.key && styles.chipActive]}>
            <Text style={[styles.chipLabel, fromKey === u.key && styles.chipLabelActive]}>
              {u.label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <Pressable
        style={styles.swapButton}
        onPress={() => {
          setFromKey(toKey);
          setToKey(fromKey);
        }}>
        <Ionicons name="swap-vertical" size={20} color={colors.fnBgActive} />
      </Pressable>

      <Text style={styles.sectionLabel}>Para</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
        {units.map((u) => (
          <Pressable
            key={u.key}
            onPress={() => setToKey(u.key)}
            style={[styles.chip, toKey === u.key && styles.chipActive]}>
            <Text style={[styles.chipLabel, toKey === u.key && styles.chipLabelActive]}>
              {u.label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.resultBox}>
        <Text style={styles.resultLabel}>Resultado</Text>
        <Text style={styles.resultValue} numberOfLines={1}>
          {output === null ? '—' : formatOutput(output)}
        </Text>
      </View>
    </View>
  );
}

function formatOutput(value: number): string {
  const rounded = Math.round(value * 1e6) / 1e6;
  return String(rounded);
}

const styles = StyleSheet.create({
  container: {
    gap: 4,
  },
  chipRow: {
    marginBottom: 12,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.fnBg,
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: colors.fnBgActive,
  },
  chipLabel: {
    color: colors.textExpr,
    fontSize: 13,
  },
  chipLabelActive: {
    color: colors.fnTextActive,
    fontWeight: '600',
  },
  input: {
    backgroundColor: colors.displayBg,
    color: colors.textPrimary,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 20,
    marginBottom: 16,
  },
  sectionLabel: {
    color: colors.textHistory,
    fontSize: 12,
    marginBottom: 6,
  },
  swapButton: {
    alignSelf: 'center',
    padding: 8,
    marginVertical: 4,
  },
  resultBox: {
    backgroundColor: colors.displayBg,
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
  },
  resultLabel: {
    color: colors.textHistory,
    fontSize: 12,
    marginBottom: 4,
  },
  resultValue: {
    color: colors.textPrimary,
    fontSize: 26,
    fontWeight: '600',
  },
});
