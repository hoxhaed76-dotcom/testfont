import React, { useState } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@context/ThemeContext';

type Props = {
  visible: boolean;
  onClose: () => void;
  onSubmit?: (payload: { emotion: 'happy'|'panic'|'fear'|'neutral'; note?: string }) => void;
};

const EMOS: Array<{key: 'happy'|'panic'|'fear'|'neutral'; label: string; icon: string; color: string}> = [
  { key: 'happy',  label: 'Happy',  icon: 'happy-outline',  color: '#22c55e' },
  { key: 'panic',  label: 'Panic',  icon: 'alert-circle-outline', color: '#ef4444' },
  { key: 'fear',   label: 'Fear',   icon: 'skull-outline',  color: '#f59e0b' },
  { key: 'neutral',label: 'Neutral',icon: 'ellipse-outline', color: '#64748b' },
];

const FeelingModal: React.FC<Props> = ({ visible, onClose, onSubmit }) => {
  const { themeColors } = useTheme();
  const [selected, setSelected] = useState<'happy'|'panic'|'fear'|'neutral'>('neutral');
  const [note, setNote] = useState('');

  const handleSend = () => {
    onSubmit?.({ emotion: selected, note });
    onClose();
    setNote('');
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.fill}>
        <BlurView intensity={40} tint={themeColors.dark ? 'dark' : 'light'} style={styles.fill} />

        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.center}>
          <View style={[styles.card, { backgroundColor: themeColors.dark ? 'rgba(22,22,22,0.85)' : 'rgba(255,255,255,0.85)' }]}>
            <Text style={[styles.title, { color: themeColors.colors.text }]}>Share how you feel</Text>

            <View style={styles.row}>
              {EMOS.map(e => (
                <TouchableOpacity
                  key={e.key}
                  style={[
                    styles.emoBtn,
                    { borderColor: e.color, backgroundColor: selected === e.key ? e.color+'22' : 'transparent' }
                  ]}
                  onPress={() => setSelected(e.key)}
                >
                  <Ionicons name={e.icon as any} size={22} color={e.color} />
                  <Text style={[styles.emoLabel, { color: themeColors.colors.text }]}>{e.label}</Text>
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
                { color: themeColors.colors.text, borderColor: themeColors.colors.surfaceVariant }
              ]}
            />

            <View style={styles.actions}>
              <TouchableOpacity onPress={onClose} style={[styles.btn, styles.outlineBtn]}>
                <Text style={[styles.btnText, { color: themeColors.colors.text }]}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleSend} style={[styles.btn, { backgroundColor: themeColors.colors.primary }]}>
                <Text style={[styles.btnText, { color: '#fff' }]}>Send</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  fill: { ...StyleSheet.absoluteFillObject },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  card: {
    width: '90%',
    borderRadius: 20,
    padding: 16,
    backdropFilter: 'blur(8px)' as any, // RN iOS ignores; BlurView e bën punën
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  title: { fontSize: 18, fontWeight: '800', marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  emoBtn: { flex: 1, marginHorizontal: 4, paddingVertical: 8, borderRadius: 12, borderWidth: 1, alignItems: 'center' },
  emoLabel: { marginTop: 4, fontWeight: '600', fontSize: 12 },
  input: { minHeight: 90, borderWidth: 1, borderRadius: 12, padding: 12, textAlignVertical: 'top' },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 12 },
  btn: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 12, marginLeft: 8 },
  outlineBtn: { borderWidth: 1, borderColor: 'rgba(0,0,0,0.12)' },
  btnText: { fontWeight: '800' },
});

export default FeelingModal;
