import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';

export default function CreateNotificationModal() {
  return (
    <View style={styles.wrap}>
      <View style={styles.sheet}>
        <Text style={styles.title}>Create notification</Text>
        <Pressable onPress={() => {}} style={styles.btn}>
          <Text style={{ color: '#fff', fontWeight: '700' }}>Close</Text>
        </Pressable>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: '#fff', padding: 20, borderTopLeftRadius: 16, borderTopRightRadius: 16 },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  btn: { backgroundColor: '#2563eb', padding: 12, borderRadius: 10, alignItems: 'center' },
});
