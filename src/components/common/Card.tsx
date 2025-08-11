import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '@context/ThemeContext';

export default function Card({ title, style, children }: { title?: string; style?: ViewStyle; children?: React.ReactNode }) {
  const { themeColors } = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: themeColors.colors.surface }, style]}>
      {!!title && <Text style={[styles.title, { color: themeColors.colors.text }]}>{title}</Text>}
      {children}
    </View>
  );
}
const styles = StyleSheet.create({
  card: { borderRadius: 16, padding: 16, marginBottom: 12 },
  title: { fontWeight: '700', fontSize: 16, marginBottom: 10 },
});
