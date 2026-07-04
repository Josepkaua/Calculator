import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';

import { ConstantsModal } from '@/components/ConstantsModal';
import { HistoryModal } from '@/components/HistoryModal';
import { CalculatorProvider } from '@/context/CalculatorContext';
import { colors } from '@/theme/colors';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  return (
    <CalculatorProvider>
      <View style={styles.root}>
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: colors.fnBgActive,
            tabBarInactiveTintColor: colors.textHistory,
            tabBarStyle: { backgroundColor: colors.calcBg, borderTopColor: colors.border },
          }}>
          <Tabs.Screen
            name="index"
            options={{
              title: 'Básico',
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="calculator-outline" size={size} color={color} />
              ),
            }}
          />
          <Tabs.Screen
            name="scientific"
            options={{
              title: 'Científico',
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="flask-outline" size={size} color={color} />
              ),
            }}
          />
          <Tabs.Screen
            name="converter"
            options={{
              title: 'Conversor',
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="swap-horizontal-outline" size={size} color={color} />
              ),
            }}
          />
          <Tabs.Screen
            name="formulas"
            options={{
              title: 'Fórmulas',
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="library-outline" size={size} color={color} />
              ),
            }}
          />
          <Tabs.Screen
            name="graph"
            options={{
              title: 'Gráfico',
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="analytics-outline" size={size} color={color} />
              ),
            }}
          />
        </Tabs>
        <HistoryModal />
        <ConstantsModal />
      </View>
    </CalculatorProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.screenBg,
  },
});
