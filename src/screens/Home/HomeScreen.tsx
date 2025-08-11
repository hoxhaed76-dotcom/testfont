import React from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { useMood } from '../../context/MoodContext';
import { usePulse } from '../../context/PulseContext';
import { useTheme } from '../../context/ThemeContext';

const EMO_COLORS: Record<string,string> = {
  happy:'#22c55e', inlove:'#ef4444', bored:'#f59e0b', sad:'#3b82f6', scared:'#a78bfa', surprised:'#06b6d4', neutral:'#64748b',
};
const EMO_LABELS: Record<string,string> = {
  happy:'Happy', inlove:'In love', bored:'Bored', sad:'Sad', scared:'Scared', surprised:'Surprised', neutral:'Neutral',
};
const pulsePercent = (lvl:0|1|2)=> (lvl===2 ? 85 : (lvl===1 ? 55 : 19));
const pulseColor  = (lvl:0|1|2)=> (lvl===2 ? '#ef4444' : (lvl===1 ? '#f59e0b' : '#22c55e'));

export default function HomeScreen(){
  const navigation = useNavigation<any>();
  const { mood } = useMood();
  const { level } = usePulse();
  const { colors } = useTheme();

  const emoColor = EMO_COLORS[mood] ?? EMO_COLORS.neutral;
  const emoText  = EMO_LABELS[mood] ?? 'Neutral';

  return (
    <View style={{flex:1, backgroundColor: colors.background}}>
      <LinearGradient colors={['#111827','#0A0F1E']} style={{height:140, paddingTop:48, paddingHorizontal:18}}>
        <Text style={{color:'#A5B4FC', fontSize:13, marginBottom:6}}>hello, LivePulse</Text>
        <Text style={{color:'#fff', fontSize:28, fontWeight:'800'}}>Welcome back</Text>
        <View style={{flexDirection:'row', alignItems:'center', marginTop:8}}>
          <Ionicons name="location" size={14} color="#60A5FA" />
          <Text style={{color:'#93C5FD', marginLeft:6}}>Your zone</Text>
        </View>
      </LinearGradient>

      <ScrollView contentContainerStyle={{padding:16, paddingBottom:120}}>
        <View style={[styles.card, {backgroundColor: colors.card, borderColor: colors.border}]}>
          <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center'}}>
            <Text style={[styles.cardTitle, {color: colors.text}]}>Emo Zone</Text>
            <View style={{flexDirection:'row', alignItems:'center', gap:8}}>
              <View style={{width:10, height:10, borderRadius:5, backgroundColor: emoColor}} />
              <Text style={{color: colors.text, fontWeight:'700'}}>{emoText}</Text>
            </View>
          </View>
          <Text style={{color: colors.subtle, marginTop:6}}>current emotion in your area</Text>
          <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginTop:12}}>
            <Pressable style={[styles.btnGhost,{backgroundColor:'rgba(255,255,255,0.08)'}]} onPress={()=>navigation.navigate('Tabs',{ screen:'MapTab', params:{ mode:'emo' } })}>
              <Ionicons name="map" size={16} color="#93C5FD" />
              <Text style={styles.btnGhostText}>Open Map</Text>
            </Pressable>
            <Pressable style={[styles.btnPrimary,{backgroundColor: colors.primary}]} onPress={()=>navigation.navigate('CreateNotificationModal',{ preset:'emo' })}>
              <Ionicons name="add" size={16} color="#fff" />
              <Text style={styles.btnPrimaryText}>Share feeling</Text>
            </Pressable>
          </View>
        </View>

        <View style={[styles.card, {backgroundColor: colors.card, borderColor: colors.border}]}>
          <Text style={[styles.cardTitle, {color: colors.text}]}>Zone Pulse</Text>
          <Text style={{color: colors.subtle, marginBottom:10}}>live activity around you</Text>
          <View style={{height:14, borderRadius:10, overflow:'hidden', backgroundColor:'rgba(255,255,255,0.08)'}}>
            <View style={{width:`${pulsePercent(level)}%`, height:'100%', backgroundColor: pulseColor(level)}} />
          </View>
          <Pressable style={[styles.btnGhost,{alignSelf:'flex-end', marginTop:12, backgroundColor:'rgba(255,255,255,0.08)'}]} onPress={()=>navigation.navigate('Tabs',{ screen:'MapTab', params:{ mode:'pulse' } })}>
            <Ionicons name="pulse" size={16} color="#FCA5A5" />
            <Text style={styles.btnGhostText}>Open Pulse</Text>
          </Pressable>
        </View>

        <View style={{flexDirection:'row', gap:12}}>
          <Pressable style={[styles.quick,{backgroundColor: colors.card, borderColor: colors.border}]} onPress={()=>navigation.navigate('Tabs',{screen:'MapTab'})}>
            <Ionicons name="map" size={22} color="#60A5FA" />
            <Text style={[styles.quickText,{color: colors.text}]}>Map</Text>
          </Pressable>
          <Pressable style={[styles.quick,{backgroundColor: colors.card, borderColor: colors.border}]} onPress={()=>navigation.navigate('CreateNotificationModal',{preset:'emo'})}>
            <Ionicons name="notifications" size={22} color="#93C5FD" />
            <Text style={[styles.quickText,{color: colors.text}]}>Notifications</Text>
          </Pressable>
          <Pressable style={[styles.quick,{backgroundColor: colors.card, borderColor: colors.border}]} onPress={()=>navigation.navigate('Contacts')}>
            <Ionicons name="people" size={22} color="#60A5FA" />
            <Text style={[styles.quickText,{color: colors.text}]}>Contacts</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  card:{ borderWidth:1, borderRadius:20, padding:16, marginBottom:14, shadowColor:'#000', shadowOpacity:0.25, shadowRadius:18, shadowOffset:{width:0, height:8} },
  cardTitle:{ fontSize:18, fontWeight:'800' },
  btnGhost:{ flexDirection:'row', alignItems:'center', gap:8, paddingHorizontal:14, paddingVertical:10, borderRadius:12 },
  btnGhostText:{ color:'#E5E7EB', fontWeight:'600' },
  btnPrimary:{ flexDirection:'row', alignItems:'center', gap:8, paddingHorizontal:14, paddingVertical:10, borderRadius:12 },
  btnPrimaryText:{ color:'#fff', fontWeight:'700' },
  quick:{ flex:1, borderRadius:16, padding:14, borderWidth:1, alignItems:'center', gap:10 },
  quickText:{ fontWeight:'600' },
});
