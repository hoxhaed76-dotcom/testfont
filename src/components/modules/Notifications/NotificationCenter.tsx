import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../context/ThemeContext';
import { useNotificationContext } from '../../../context/NotificationContext';
import NotificationModal from './NotificationModal';

const NotificationCenter: React.FC = () => {
  const { themeColors } = useTheme();
  const { notifications, markAllAsRead, clearNotifications } = useNotificationContext();
  const [visible, setVisible] = useState(false);

  const unread = notifications.filter(n => !n.read).length;

  return (
    <>
      <View style={styles.container}>
        <TouchableOpacity
          onPress={() => setVisible(true)}
          style={[styles.bellBtn, { backgroundColor: themeColors.colors.surface }]}
        >
          <Ionicons name="notifications" size={22} color={themeColors.colors.primary} />
          {unread > 0 && (
            <View style={[styles.badge, { backgroundColor: themeColors.colors.error }]}>
              <Text style={styles.badgeText}>{unread}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <NotificationModal
        visible={visible}
        onClose={() => setVisible(false)}
        notifications={notifications}
      />

      {visible && (
        <View style={styles.actionsRow}>
          <TouchableOpacity onPress={markAllAsRead} style={styles.action}>
            <Text>Mark all as read</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={clearNotifications} style={styles.action}>
            <Text>Clear</Text>
          </TouchableOpacity>
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'flex-end' },
  bellBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  actionsRow: { flexDirection: 'row', justifyContent: 'space-around', paddingTop: 8 },
  action: { padding: 8 },
});

export default NotificationCenter;
