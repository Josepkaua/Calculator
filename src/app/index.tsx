import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Display } from '@/components/Display';
import { BasicKeypad } from '@/components/keypad/BasicKeypad';
import { MemoryRow } from '@/components/keypad/MemoryRow';
import { colors } from '@/theme/colors';

export default function BasicScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.card}>
        <Display />
        <MemoryRow />
        <BasicKeypad />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.screenBg,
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
