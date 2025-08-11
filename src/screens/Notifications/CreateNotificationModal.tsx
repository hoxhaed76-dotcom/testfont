import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useMood } from '../../context/MoodContext';
import { usePulse } from '../../context/PulseContext';
import { useNotifications } from '../../context/NotificationContext';

const EMOTIONS = [
  { id:'happy',      label:'Happy',      emoji:'😊', color:'#22c55e' },
  { id:'inlove',     label:'In love',    emoji:'😍', color:'#ef4444' },
  { id:'bored',      label:'Bored',      emoji:'😐', color:'#f59e0b' },
  { id:'sad',        label:'Sad',        emoji:'😢', color:'#3b82f6' },
  { id:'scared',     label:'Scared',     emoji:'😨', color:'#a78bfa' },
  { id:'surprised',  label:'Surprised',  emoji:'😮', color:'#06b6d4' },
  { id:'neutral',    label:'Neutral',    emoji:'😶', color:'#64748b' },
];

export default function CreateNotificationModal() {
  const nav = useNavigation<any>();
  const route = useRoute<any>();
  const preset: 'emo'|'pulse' | undefined = route?.params?.preset;

  const { setMood } = useMood();
  const { setLevel } = usePulse();
  const { createNotification } = useNotifications();

  const [type, setType] = useState<'emo'|'pulse'>(preset ?? 'emo');
  const [message, setMessage] = useState('');
  const [selectedEmo, setSelectedEmo] = useState(EMOTIONS[6]); // neutral
  const [pulse, setPulseLocal] = useState<0|1|2>(0);

  const onPost = async () => {
    if (type === 'emo') {
      setMood(selectedEmo.id as any);
      await createNotification({ type:'emo', message: message || selectedEmo.label, emotion: selectedEmo.id });
    } else {
      setLevel(pulse);
      await createNotification({ type:'pulse', message: message || (pulse===2?'High':'Low/Med activity'), level: pulse });
    }
    nav.goBack();
  };

  return (
    <View style={styles.overlay}>
      <BlurView intensity={60} tint="dark" style={StyleSheet.absoluteFill} />
      <Pressable style={StyleSheet.absoluteFill} onPress={() => nav.goBack()} />

      <View style={styles.card}>
        <View style={styles.headerRow}>
          <Pressable onPress={() => setType('emo')} style={[styles.chip, type==='emo' && styles.chipActive]}><Text style={[styles.chipText, type==='emo' && styles.chipTextActive]}>Emotion</Text></Pressable>
          <Pressable onPress={() => setType('pulse')} style={[styles.chip, type==='pulse' && styles.chipActive]}><Text style={[styles.chipText, type==='pulse' && styles.chipTextActive]}>Pulse</Text></Pressable>
        </View>

        {type === 'emo' ? (
          <>
            <Text style={styles.sectionTitle}>Pick your feeling</Text>
            <View style={styles.emojiGrid}>
              {EMOTIONS.map(e => (
                <Pressable key={e.id} onPress={()=>setSelectedEmo(e)} style={[styles.emojiItem, { backgroundColor: e.color + '33', borderColor: e.color }, selectedEmo.id===e.id && { borderWidth:2, transform:[{scale:1.02}] }]}>
                  <Text style={{fontSize:24}}>{e.emoji}</Text>
                  <Text style={{color:'#E5E7EB', fontWeight:'600'}}>{e.label}</Text>
                </Pressable>
              ))}
            </View>
          </>
        ) : (
          <>
            <Text style={styles.sectionTitle}>Activity level</Text>
            <View style={styles.row}>
              <Pressable onPress={()=>setPulseLocal(0)} style={[styles.level, pulse===0 && styles.levelActiveLow]}><Text style={styles.levelText}>Low</Text></Pressable>
              <Pressable onPress={()=>setPulseLocal(1)} style={[styles.level, pulse===1 && styles.levelActiveMed]}><Text style={styles.levelText}>Med</Text></Pressable>
              <Pressable onPress={()=>setPulseLocal(2)} style={[styles.level, pulse===2 && styles.levelActiveHigh]}><Text style={styles.levelText}>High</Text></Pressable>
            </View>
          </>
        )}

        <TextInput placeholder="Write something…" placeholderTextColor="#9AA0AF" value={message} onChangeText={setMessage} multiline style={styles.input} />

        <View style={styles.actions}>
          <Pressable onPress={() => nav.goBack()} style={[styles.btn, styles.btnGhost]}><Text style={styles.btnGhostText}>Cancel</Text></Pressable>
          <Pressable onPress={onPost} style={[styles.btn, styles.btnPrimary]}><Text style={styles.btnPrimaryText}>Post</Text></Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay:{ flex:1, justifyContent:'center', alignItems:'center' },
  card:{ width:'88%', backgroundColor:'rgba(20,24,38,0.9)', borderRadius:24, padding:20, borderWidth:1, borderColor:'rgba(255,255,255,0.10)', shadowColor:'#000', shadowOpacity:0.3, shadowRadius:24, shadowOffset:{width:0,height:10}},
  headerRow:{ flexDirection:'row', gap:10, marginBottom:12 },
  chip:{ paddingHorizontal:14, paddingVertical:8, borderRadius:999, backgroundColor:'rgba(255,255,255,0.06)', borderWidth:1, borderColor:'rgba(255,255,255,0.12)' },
  chipActive:{ backgroundColor:'rgba(124,58,237,0.25)', borderColor:'rgba(124,58,237,0.6)' },
  chipText:{ color:'#BFC5D1', fontWeight:'600' }, chipTextActive:{ color:'#fff' },
  sectionTitle:{ color:'#fff', fontWeight:'800', marginBottom:8, marginTop:4 },
  emojiGrid:{ flexDirection:'row', flexWrap:'wrap', gap:10, marginBottom:10 },
  emojiItem:{ width:'30%', minWidth:96, alignItems:'center', justifyContent:'center', gap:6, paddingVertical:10, borderRadius:14, borderWidth:1 },
  row:{ flexDirection:'row', gap:10, marginBottom:10 },
  level:{ flex:1, alignItems:'center', paddingVertical:12, borderRadius:12, backgroundColor:'rgba(255,255,255,0.06)', borderWidth:1, borderColor:'rgba(255,255,255,0.12)' },
  levelActiveLow:{ backgroundColor:'rgba(34,197,94,0.22)', borderColor:'rgba(34,197,94,0.6)' },
  levelActiveMed:{ backgroundColor:'rgba(234,179,8,0.22)', borderColor:'rgba(234,179,8,0.6)' },
  levelActiveHigh:{ backgroundColor:'rgba(239,68,68,0.22)', borderColor:'rgba(239,68,68,0.6)' },
  input:{ minHeight:80, color:'#fff', borderRadius:16, padding:12, backgroundColor:'rgba(255,255,255,0.06)', borderWidth:1, borderColor:'rgba(255,255,255,0.12)', textAlignVertical:'top', marginTop:6 },
  actions:{ flexDirection:'row', justifyContent:'flex-end', gap:10, marginTop:12 },
  btn:{ paddingHorizontal:16, paddingVertical:12, borderRadius:12 },
  btnGhost:{ backgroundColor:'rgba(255,255,255,0.06)' }, btnGhostText:{ color:'#E5E7EB', fontWeight:'600' },
  btnPrimary:{ backgroundColor:'#7C3AED' }, btnPrimaryText:{ color:'#fff', fontWeight:'700' },
});
