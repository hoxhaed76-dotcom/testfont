import React from 'react';
import { View, Text, Switch, Pressable } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import i18n from '../../config/i18n';

export default function SettingsScreen(){
  const { mode, colors, toggleTheme } = useTheme();
  const isDark = mode === 'dark';

  const setLang = async (lng: 'en' | 'fr') => {
    try { await i18n.changeLanguage(lng); } catch (e) { console.warn(e); }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background, padding: 16 }}>
      <Text style={{ color: colors.text, fontSize: 22, fontWeight: '800', marginBottom: 16 }}>
        {i18n.t('settings.title', 'Settings')}
      </Text>

      <View style={{ backgroundColor: colors.card, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: colors.border }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <Text style={{ color: colors.text, fontSize: 16, fontWeight: '600' }}>
            {i18n.t('settings.darkMode', 'Dark Mode')}
          </Text>
          <Switch value={isDark} onValueChange={toggleTheme} />
        </View>

        <Text style={{ color: colors.subtle, marginBottom: 6 }}>
          {i18n.t('settings.language', 'Language')}
        </Text>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Pressable onPress={() => setLang('en')} style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, backgroundColor: '#1f2937' }}>
            <Text style={{ color: '#fff', fontWeight: '700' }}>EN</Text>
          </Pressable>
          <Pressable onPress={() => setLang('fr')} style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, backgroundColor: '#1f2937' }}>
            <Text style={{ color: '#fff', fontWeight: '700' }}>FR</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
