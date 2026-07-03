import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Display } from '@/components/Display';
import { MemoryRow } from '@/components/keypad/MemoryRow';
import { ScientificKeypad } from '@/components/keypad/ScientificKeypad';
import { colors } from '@/theme/colors';

export default function ScientificScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <Display />
          <MemoryRow />
          <ScientificKeypad />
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
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: colors.calcBg,
    borderRadius: 20,
    padding: 18,
  },
});
