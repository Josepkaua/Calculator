import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GraphCanvas } from '@/components/graph/GraphCanvas';
import { computeYRange, sampleFunction, type PlotPoint } from '@/lib/plot';
import { colors } from '@/theme/colors';

const DEFAULT_RANGE: [number, number] = [-10, 10];
const SAMPLES = 200;
const DEBOUNCE_MS = 300;

export default function GraphScreen() {
  const [expression, setExpression] = useState('sin(x)');
  const [range, setRange] = useState<[number, number]>(DEFAULT_RANGE);
  const [points, setPoints] = useState<PlotPoint[]>([]);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setPoints(sampleFunction(expression, range[0], range[1], SAMPLES));
    }, DEBOUNCE_MS);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [expression, range]);

  const [yMin, yMax] = computeYRange(points);

  function handleRangeChange(xMin: number, xMax: number) {
    if (xMax - xMin < 0.01) return;
    setRange([xMin, xMax]);
  }

  function resetZoom() {
    setRange(DEFAULT_RANGE);
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <Text style={styles.title}>Gráfico</Text>

          <View style={styles.inputRow}>
            <Text style={styles.prefix}>y =</Text>
            <TextInput
              value={expression}
              onChangeText={setExpression}
              style={styles.input}
              placeholder="ex: sin(x)"
              placeholderTextColor={colors.textHistory}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <GraphCanvas
            points={points}
            xMin={range[0]}
            xMax={range[1]}
            yMin={yMin}
            yMax={yMax}
            onRangeChange={handleRangeChange}
          />

          <Pressable style={styles.resetButton} onPress={resetZoom}>
            <Text style={styles.resetLabel}>Resetar zoom</Text>
          </Pressable>

          <Text style={styles.hint}>Arraste para mover, use dois dedos para dar zoom.</Text>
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
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  prefix: {
    color: colors.textExpr,
    fontSize: 16,
    fontWeight: '600',
  },
  input: {
    flex: 1,
    backgroundColor: colors.displayBg,
    color: colors.textPrimary,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
  },
  resetButton: {
    backgroundColor: colors.fnBg,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  resetLabel: {
    color: colors.textExpr,
    fontWeight: '600',
  },
  hint: {
    color: colors.textHistory,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 10,
  },
});
