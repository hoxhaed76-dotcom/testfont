import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useMood } from '../../context/MoodContext';
import { usePulse } from '../../context/PulseContext';
// nqs ke AuthContext me user
let useAuth: any;
try { useAuth = require('../../context/AuthContext').useAuth; } catch {}

const EMO_LABELS: Record<string,string> = { happy:'Happy', inlove:'In love', bored:'Bored', sad:'Sad', scared:'Scared', surprised:'Surprised', neutral:'Neutral' };

export default function ProfileScreen(){
  const { colors } = useTheme();
  const { mood } = useMood();
  const { level } = usePulse();
  const auth = useAuth ? useAuth() : { user:null };
  const name = auth?.user?.displayName || auth?.user?.email || 'John Doe';

  const pulseText = level===2?'High': level===1?'Medium':'Low';

  return (
    <View style={{ flex:1, backgroundColor: colors.background, padding:24, justifyContent:'center', alignItems:'center' }}>
      <View style={{ width:88, height:88, borderRadius:44, backgroundColor: colors.card, borderWidth:1, borderColor: colors.border, alignItems:'center', justifyContent:'center', marginBottom:12 }}>
        <Text style={{ color: colors.text, fontSize:28, fontWeight:'800' }}>{name.charAt(0).toUpperCase()}</Text>
      </View>
      <Text style={{ color: colors.text, fontSize:20, fontWeight:'800' }}>{name}</Text>
      {!!auth?.user?.email && <Text style={{ color: colors.subtle, marginTop:4 }}>{auth.user.email}</Text>}

      <View style={{ marginTop:18, gap:6, alignItems:'center' }}>
        <Text style={{ color: colors.text, fontWeight:'700' }}>Emo Zone: {EMO_LABELS[mood] ?? 'Neutral'}</Text>
        <Text style={{ color: colors.text, fontWeight:'700' }}>Zone Pulse: {pulseText}</Text>
      </View>
    </View>
  );
}
