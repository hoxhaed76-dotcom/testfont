import React, { useState } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Platform } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@context/ThemeContext';
import { useNotificationContext } from '@context/NotificationContext';

type Props = { visible: boolean; onClose: () => void };

const CreateNotificationModal: React.FC<Props> = ({ visible, onClose }) => {
  const { themeColors } = useTheme();
  const { schedulePushNotification } = useNotificationContext();
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [imageUri, setImageUri] = useState<string | undefined>();
  const [sending, setSending] = useState(false);

  const pickImage = async () => {
    const r = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });
    if (!r.canceled) setImageUri(r.assets[0].uri);
  };

  const onSend = async () => {
    if (!title.trim() && !message.trim()) return;
    setSending(true);
    try {
      let coords;
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const loc = await Location.getCurrentPositionAsync({});
        coords = { latitude: loc.coords.latitude, longitude: loc.coords.longitude };
      }
      schedulePushNotification(title || 'Notification', message || '', 1, {
        coords,
        mediaUri: imageUri,
      });
      setTitle(''); setMessage(''); setImageUri(undefined);
      onClose();
    } finally {
      setSending(false);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={[styles.sheet, { backgroundColor: themeColors.colors.surface }]}>
          <View style={styles.row}>
            <Text style={[styles.title, { color: themeColors.colors.text }]}>Create notification</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color={themeColors.colors.text} />
            </TouchableOpacity>
          </View>

          <TextInput
            placeholder="Title"
            placeholderTextColor={themeColors.colors.placeholder}
            value={title}
            onChangeText={setTitle}
            style={[styles.input, { color: themeColors.colors.text, backgroundColor: themeColors.colors.surfaceVariant }]}
          />
          <TextInput
            placeholder="Message"
            placeholderTextColor={themeColors.colors.placeholder}
            value={message}
            onChangeText={setMessage}
            multiline
            style={[
              styles.input, styles.multiline,
              { color: themeColors.colors.text, backgroundColor: themeColors.colors.surfaceVariant },
            ]}
          />

          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.preview} />
          ) : (
            <TouchableOpacity style={styles.attach} onPress={pickImage}>
              <Ionicons name="image" size={22} color={themeColors.colors.primary} />
              <Text style={{ marginLeft: 8, color: themeColors.colors.primary }}>Attach image</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            disabled={sending}
            onPress={onSend}
            style={[styles.sendBtn, { backgroundColor: themeColors.colors.primary, opacity: sending ? 0.6 : 1 }]}>
            <Text style={styles.sendTxt}>{sending ? 'Sending…' : 'Send'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.4)' },
  sheet: { padding: 16, borderTopLeftRadius: 16, borderTopRightRadius: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  title: { fontSize: 18, fontWeight: '700' },
  input: { borderRadius: 10, paddingHorizontal: 14, paddingVertical: Platform.select({ ios: 14, android: 10 }), marginBottom: 10 },
  multiline: { minHeight: 80, textAlignVertical: 'top' },
  attach: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  preview: { height: 140, borderRadius: 10, marginBottom: 12 },
  sendBtn: { borderRadius: 10, paddingVertical: 12, alignItems: 'center' },
  sendTxt: { color: '#fff', fontWeight: '700' },
});

export default CreateNotificationModal;
