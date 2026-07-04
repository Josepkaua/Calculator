import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { formatResult } from '@/lib/formatNumber';
import { FORMULAS, SUBJECT_LABELS, type Formula, type FormulaSubject } from '@/lib/formulas';
import { colors } from '@/theme/colors';

const SUBJECTS = Object.keys(SUBJECT_LABELS) as FormulaSubject[];

export default function FormulasScreen() {
  const [subject, setSubject] = useState<FormulaSubject>('fisica');
  const [formula, setFormula] = useState<Formula | null>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  const [computedKey, setComputedKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const formulasInSubject = useMemo(() => FORMULAS.filter((f) => f.subject === subject), [subject]);

  function selectSubject(next: FormulaSubject) {
    setSubject(next);
    setFormula(null);
    setValues({});
    setComputedKey(null);
    setError(null);
  }

  function selectFormula(next: Formula) {
    setFormula(next);
    setValues({});
    setComputedKey(null);
    setError(null);
  }

  function updateValue(key: string, text: string) {
    setValues((prev) => ({ ...prev, [key]: text }));
    setComputedKey(null);
    setError(null);
  }

  function handleCompute() {
    if (!formula) return;
    const emptyKeys = formula.variables.filter((v) => !(values[v.key] ?? '').trim());

    if (emptyKeys.length === 0) {
      setError('Deixe um campo em branco para calcular.');
      return;
    }
    if (emptyKeys.length > 1) {
      setError('Deixe apenas um campo em branco.');
      return;
    }

    const targetKey = emptyKeys[0].key;
    const solver = formula.solve[targetKey];
    if (!solver) {
      setError('Essa variável não pode ser calculada automaticamente nesta fórmula.');
      return;
    }

    const numericValues: Record<string, number> = {};
    for (const v of formula.variables) {
      if (v.key === targetKey) continue;
      const raw = (values[v.key] ?? '').trim().replace(',', '.');
      const n = Number(raw);
      if (Number.isNaN(n)) {
        setError(`Valor inválido em "${v.label}".`);
        return;
      }
      numericValues[v.key] = n;
    }

    let result: number;
    try {
      result = solver(numericValues);
    } catch {
      setError('Erro ao calcular.');
      return;
    }
    if (!Number.isFinite(result)) {
      setError('Resultado inválido (divisão por zero?).');
      return;
    }

    setValues((prev) => ({ ...prev, [targetKey]: formatResult(result) }));
    setComputedKey(targetKey);
    setError(null);
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <Text style={styles.title}>Fórmulas</Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
            {SUBJECTS.map((key) => (
              <Pressable
                key={key}
                onPress={() => selectSubject(key)}
                style={[styles.chip, subject === key && styles.chipActive]}>
                <Text style={[styles.chipLabel, subject === key && styles.chipLabelActive]}>
                  {SUBJECT_LABELS[key]}
                </Text>
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.formulaList}>
            {formulasInSubject.map((f) => (
              <Pressable
                key={f.id}
                onPress={() => selectFormula(f)}
                style={[styles.formulaItem, formula?.id === f.id && styles.formulaItemActive]}>
                <Text style={styles.formulaLabel}>{f.label}</Text>
                <Text style={styles.formulaExpression}>{f.expression}</Text>
              </Pressable>
            ))}
          </View>

          {formula && (
            <View style={styles.form}>
              {formula.variables.map((v) => (
                <View key={v.key} style={styles.fieldRow}>
                  <Text style={styles.fieldLabel}>
                    {v.label}
                    {v.unit ? ` (${v.unit})` : ''}
                  </Text>
                  <TextInput
                    value={values[v.key] ?? ''}
                    onChangeText={(text) => updateValue(v.key, text)}
                    keyboardType="numeric"
                    placeholder="—"
                    placeholderTextColor={colors.textHistory}
                    style={[styles.input, computedKey === v.key && styles.inputComputed]}
                  />
                </View>
              ))}

              {error && <Text style={styles.error}>{error}</Text>}

              <Pressable style={styles.computeButton} onPress={handleCompute}>
                <Text style={styles.computeLabel}>Calcular</Text>
              </Pressable>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.screenBg,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 16,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: colors.calcBg,
    borderRadius: 20,
    padding: 18,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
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
  formulaList: {
    gap: 8,
    marginBottom: 16,
  },
  formulaItem: {
    backgroundColor: colors.fnBg,
    borderRadius: 12,
    padding: 12,
  },
  formulaItemActive: {
    backgroundColor: colors.memBg,
    borderWidth: 1,
    borderColor: colors.fnBgActive,
  },
  formulaLabel: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '600',
  },
  formulaExpression: {
    color: colors.textHistory,
    fontSize: 13,
    marginTop: 2,
  },
  form: {
    gap: 10,
  },
  fieldRow: {
    gap: 4,
  },
  fieldLabel: {
    color: colors.textHistory,
    fontSize: 12,
  },
  input: {
    backgroundColor: colors.displayBg,
    color: colors.textPrimary,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
  },
  inputComputed: {
    borderWidth: 1,
    borderColor: colors.fnBgActive,
    color: colors.fnBgActive,
    fontWeight: '700',
  },
  error: {
    color: colors.error,
    fontSize: 13,
  },
  computeButton: {
    backgroundColor: colors.eqBg,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  computeLabel: {
    color: colors.eqText,
    fontWeight: '700',
    fontSize: 15,
  },
});
