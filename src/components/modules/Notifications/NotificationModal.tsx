import React from 'react';
import { Modal, View, Text, FlatList, TouchableOpacity, StyleSheet, Image } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useTheme } from '@context/ThemeContext';
import { Notification } from '@types';
import { useNotificationContext } from '@context/NotificationContext';

interface Props {
  visible: boolean;
  onClose: () => void;
}

const NotificationModal: React.FC<Props> = ({ visible, onClose }) => {
  const { themeColors } = useTheme();
  const { notifications, markAsRead, clearAll } = useNotificationContext();

  const renderItem = ({ item }: { item: Notification }) => (
    <TouchableOpacity
      onPress={() => markAsRead(item.id, !item.read)}
      style={[
        styles.card,
        { backgroundColor: themeColors.colors.surface, opacity: item.read ? 0.6 : 1 },
      ]}
    >
      <View style={styles.row}>
        <Ionicons
          name={item.kind === 'image' ? 'image' : item.kind === 'video' ? 'videocam' : 'chatbubbles'}
          size={22}
          color={themeColors.colors.primary}
          style={{ marginRight: 10 }}
        />
        <View style={{ flex: 1 }}>
          <Text style={[styles.title, { color: themeColors.colors.text }]} numberOfLines={1}>
            {item.title}
          </Text>
          {item.message ? (
            <Text style={{ color: themeColors.colors.placeholder }} numberOfLines={2}>
              {item.message}
            </Text>
          ) : null}
          <Text style={[styles.time, { color: themeColors.colors.placeholder }]}>
            {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </View>
      </View>

      {item.kind === 'image' && item.mediaUri ? (
        <Image source={{ uri: item.mediaUri }} style={styles.preview} />
      ) : null}

      {item.kind === 'video' && item.mediaUri ? (
        <View style={[styles.videoStub, { borderColor: themeColors.colors.placeholder }]}>
          <Ionicons name="play" size={28} color={themeColors.colors.placeholder} />
          <Text style={{ color: themeColors.colors.placeholder, marginTop: 6 }}>Video (preview disabled)</Text>
        </View>
      ) : null}
    </TouchableOpacity>
  );

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={[styles.sheet, { backgroundColor: themeColors.colors.background }]}>
          <View style={styles.header}>
            <Text style={[styles.headerTitle, { color: themeColors.colors.text }]}>Notifications</Text>
            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity onPress={clearAll} style={{ marginRight: 12 }}>
                <Ionicons name="trash" size={22} color={themeColors.colors.text} />
              </TouchableOpacity>
              <TouchableOpacity onPress={onClose}>
                <Ionicons name="close" size={24} color={themeColors.colors.text} />
              </TouchableOpacity>
            </View>
          </View>

          {notifications.length ? (
            <FlatList
              data={notifications}
              keyExtractor={(i) => i.id}
              renderItem={renderItem}
              contentContainerStyle={{ paddingBottom: 20 }}
            />
          ) : (
            <View style={styles.empty}>
              <Ionicons name="notifications-off" size={48} color={themeColors.colors.placeholder} />
              <Text style={{ color: themeColors.colors.placeholder, marginTop: 10 }}>No notifications</Text>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.45)' },
  sheet: { maxHeight: '80%', borderTopLeftRadius: 18, borderTopRightRadius: 18, padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  headerTitle: { fontSize: 18, fontWeight: '700' },
  card: { borderRadius: 12, padding: 12, marginVertical: 6 },
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  title: { fontSize: 15, fontWeight: '600' },
  time: { fontSize: 12, marginTop: 4 },
  preview: { width: '100%', height: 180, borderRadius: 10, marginTop: 10 },
  videoStub: {
    marginTop: 10, height: 160, borderRadius: 10, borderWidth: 1,
    alignItems: 'center', justifyContent: 'center'
  },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 40 },
});
export default NotificationModal;
