import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

export default function SettingsScreen() {
  const { t, i18n } = useTranslation();

  return (
    <View style={s.wrap}>
      <Text style={s.title}>{t('settings.language')}</Text>
      <View style={s.row}>
        <Pressable style={s.chip} onPress={() => i18n.changeLanguage('sq')}><Text>Shqip</Text></Pressable>
        <Pressable style={s.chip} onPress={() => i18n.changeLanguage('en')}><Text>English</Text></Pressable>
        <Pressable style={s.chip} onPress={() => i18n.changeLanguage('fr')}><Text>Français</Text></Pressable>
      </View>
    </View>
  );
}
const s = StyleSheet.create({
  wrap:{flex:1, padding:24},
  title:{fontSize:18, fontWeight:'600', marginBottom:12},
  row:{flexDirection:'row', gap:10},
  chip:{paddingHorizontal:14, paddingVertical:10, backgroundColor:'#eee', borderRadius:12}
});
