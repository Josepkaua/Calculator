import { Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '@/theme/colors';

export type KeyVariant = 'num' | 'op' | 'fn' | 'fnActive' | 'eq' | 'clear' | 'mem';

interface KeyProps {
  label: string;
  onPress: () => void;
  variant?: KeyVariant;
  flex?: number;
  fontSize?: number;
}

const VARIANT_STYLES: Record<KeyVariant, { bg: string; text: string }> = {
  num: { bg: colors.numBg, text: colors.textPrimary },
  op: { bg: colors.opBg, text: colors.textPrimary },
  fn: { bg: colors.fnBg, text: colors.textExpr },
  fnActive: { bg: colors.fnBgActive, text: colors.fnTextActive },
  eq: { bg: colors.eqBg, text: colors.eqText },
  clear: { bg: colors.clearBg, text: colors.textPrimary },
  mem: { bg: colors.memBg, text: colors.textExpr },
};

export function Key({ label, onPress, variant = 'num', flex = 1, fontSize = 17 }: KeyProps) {
  const { bg, text } = VARIANT_STYLES[variant];
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.key,
        { flex, backgroundColor: bg, opacity: pressed ? 0.75 : 1 },
      ]}>
      <Text style={[styles.label, { color: text, fontSize }]} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  key: {
    height: 54,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontWeight: '600',
  },
});
