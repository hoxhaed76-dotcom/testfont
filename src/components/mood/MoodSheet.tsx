import React, { useMemo, useState } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, TextInput, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@context/ThemeContext';
import type { Emotion } from '@types';

type Props = {
  visible: boolean;
  onClose: () => void;
  onSubmit: (payload: { emotion: Emotion; note?: string }) => void;
};

const EMOTIONS: {key: Emotion; label: string; icon: keyof typeof Ionicons.glyphMap; color: string}[] = [
  { key: 'happy',   label: 'Happy',   icon: 'happy-outline',   color: '#2ecc71'},
  { key: 'panic',   label: 'Panic',   icon: 'alert-circle',    color: '#e74c3c'},
  { key: 'fear',    label: 'Fear',    icon: 'skull-outline',   color: '#f39c12'},
  { key: 'neutral', label: 'Neutral', icon: 'ellipse-outline', color: '#95a5a6'},
  { key: 'sad',     label: 'Sad',     icon: 'sad-outline',     color: '#3498db'},
  { key: 'bored',   label: 'Bored',   icon: 'remove-circle',   color: '#9b59b6'},
  { key: 'in_love', label: 'In love', icon: 'heart-outline',   color: '#e91e63'},
];

const MoodSheet: React.FC<Props> = ({ visible, onClose, onSubmit }) => {
  const { themeColors } = useTheme();
  const [selected, setSelected] = useState<Emotion>('neutral');
  const [note, setNote] = useState('');

  const cardBg = useMemo(
    () => (Platform.OS === 'ios' ? 'rgba(255,255,255,0.7)' : themeColors.colors.surface),
    [themeColors],
  );

  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <BlurView intensity={50} tint={themeColors.dark ? 'dark' : 'light'} style={StyleSheet.absoluteFill} />
        <View style={[styles.card, {backgroundColor: cardBg}]}>
          <Text style={[styles.title, {color: themeColors.colors.text}]}>Share how you feel</Text>

          <View style={styles.row}>
            {EMOTIONS.map(e => (
              <TouchableOpacity
                key={e.key}
                onPress={() => setSelected(e.key)}
                style={[
                  styles.chip,
                  { borderColor: e.color, backgroundColor: selected === e.key ? e.color+'1A' : 'transparent' },
                ]}>
                <Ionicons name={e.icon} size={20} color={e.color} />
                <Text style={[styles.chipText, {color: themeColors.colors.text}]}>{e.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput
            placeholder="Add a note (optional)…"
            placeholderTextColor={themeColors.colors.placeholder}
            value={note}
            onChangeText={setNote}
            multiline
            style={[
              styles.input,
              {borderColor: themeColors.colors.surfaceVariant, color: themeColors.colors.text, backgroundColor: themeColors.colors.surface},
            ]}
          />

          <View style={styles.actions}>
            <TouchableOpacity onPress={onClose} style={[styles.btn, styles.btnGhost]}>
              <Text style={styles.btnGhostText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onSubmit({emotion: selected, note})}
              style={[styles.btn, styles.btnPrimary]}>
              <Text style={styles.btnPrimaryText}>Send</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16, backgroundColor: 'rgba(0,0,0,0.2)' },
  card: { width: '100%', borderRadius: 24, padding: 16, overflow: 'hidden' },
  title: { fontSize: 20, fontWeight: '800', marginBottom: 12 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 1, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 14 },
  chipText: { fontWeight: '600' },
  input: { minHeight: 100, borderWidth: 1, borderRadius: 14, padding: 12, textAlignVertical: 'top' },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 12, marginTop: 14 },
  btn: { paddingVertical: 12, paddingHorizontal: 18, borderRadius: 14 },
  btnGhost: { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#ccc' },
  btnGhostText: { fontWeight: '700' },
  btnPrimary: { backgroundColor: '#1877F2' },
  btnPrimaryText: { color: '#fff', fontWeight: '800' },
});

export default MoodSheet;
