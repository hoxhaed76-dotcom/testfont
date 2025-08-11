import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { Emotion } from '@types';
import { moodColor } from '@utils/mood';
import { useTheme } from '@context/ThemeContext';

export default function EmoZone({ emotion }: { emotion: Emotion }) {
  const { themeColors } = useTheme();
  return (
    <View style={[styles.wrap, { borderColor: moodColor(emotion), backgroundColor: themeColors.colors.surface }]}>
      <Text style={{ fontWeight: '700' }}>Emo Zone</Text>
      <Text style={{ color: moodColor(emotion) }}>{emotion}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: { borderWidth: 2, borderRadius: 16, padding: 16, alignItems: 'center' },
});
