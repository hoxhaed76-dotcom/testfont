import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ContactsScreen() {
  return (
    <View style={styles.c}>
      <Text style={{fontSize:18, fontWeight:'600'}}>Contacts</Text>
      <Text style={{color:'#6b7280'}}>Coming soon…</Text>
    </View>
  );
}
const styles = StyleSheet.create({ c:{flex:1, alignItems:'center', justifyContent:'center'}});
