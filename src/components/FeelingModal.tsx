import React, { useState } from 'react';
import { Modal, View, Text, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';

type Props = {
  visible: boolean;
  onClose: () => void;
  onSend: (payload: { emotion: string; note?: string }) => void;
};

const EMOTIONS = [
  { key: 'happy', label: 'Happy' },
  { key: 'panic', label: 'Panic' },
  { key: 'fear', label: 'Fear' },
  { key: 'neutral', label: 'Neutral' },
  { key: 'sad', label: 'Sad' },
  { key: 'bored', label: 'Bored' },
  { key: 'inlove', label: 'In love' },
];

export default function FeelingModal({ visible, onClose, onSend }: Props) {
  const [emotion, setEmotion] = useState('happy');
  const [note, setNote] = useState('');

  return (
    <Modal transparent animationType="fade" visible={visible} onRequestClose={onClose}>
      <BlurView intensity={40} tint="light" style={StyleSheet.absoluteFill} />
      <View style={styles.wrap}>
        <View style={styles.card}>
          <Text style={styles.title}>Share how you feel</Text>

          <View style={styles.row}>
            {EMOTIONS.map(e => (
              <TouchableOpacity
                key={e.key}
                onPress={() => setEmotion(e.key)}
                style={[styles.chip, emotion === e.key && styles.chipActive]}
              >
                <Text style={[styles.chipTxt, emotion === e.key && styles.chipTxtActive]}>{e.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput
            placeholder="Add a note (optional)…"
            value={note}
            onChangeText={setNote}
            style={styles.input}
            multiline
          />

          <View style={styles.actions}>
            <TouchableOpacity onPress={onClose} style={[styles.btn, styles.btnGhost]}>
              <Text style={[styles.btnTxt, styles.btnGhostTxt]}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => { onSend({ emotion, note: note.trim() || undefined }); onClose(); }}
              style={[styles.btn, styles.btnPrimary]}
            >
              <Text style={[styles.btnTxt, styles.btnPrimaryTxt]}>Send</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  card: {
    width: '100%',
    borderRadius: 22,
    overflow: 'hidden',
    padding: 18,
    backgroundColor: 'rgba(255,255,255,0.65)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.45)',
  },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  chip: {
    paddingVertical: 8, paddingHorizontal: 12,
    borderRadius: 999, backgroundColor: 'rgba(0,0,0,0.06)',
  },
  chipActive: { backgroundColor: '#2563eb' },
  chipTxt: { color: '#111' },
  chipTxtActive: { color: '#fff', fontWeight: '600' },
  input: {
    minHeight: 90, borderRadius: 12, padding: 12,
    backgroundColor: 'rgba(255,255,255,0.85)', marginBottom: 12,
  },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10 },
  btn: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 10 },
  btnGhost: { backgroundColor: 'transparent' },
  btnGhostTxt: { color: '#111' },
  btnPrimary: { backgroundColor: '#2563eb' },
  btnPrimaryTxt: { color: '#fff', fontWeight: '700' },
});
