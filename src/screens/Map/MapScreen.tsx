import React, { useEffect, useRef, useState } from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import MapView, { Marker, Circle, PROVIDER_GOOGLE } from 'react-native-maps';
import * as Location from 'expo-location';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useMood } from '../../context/MoodContext';
import { usePulse } from '../../context/PulseContext';
import { useNotifications } from '../../context/NotificationContext';

const TIRANA = { latitude: 41.3275, longitude: 19.8187 };
const EMO_COLORS: Record<string,string> = {
  happy:'#22c55e', inlove:'#ef4444', bored:'#f59e0b', sad:'#3b82f6', scared:'#a78bfa', surprised:'#06b6d4', neutral:'#64748b',
};
const pulseColor = (lvl:0|1|2)=> lvl===2 ? '#ef4444' : lvl===1 ? '#f59e0b' : '#22c55e';
const pulseFill  = (lvl:0|1|2)=> lvl===2 ? 'rgba(239,68,68,0.22)' : lvl===1 ? 'rgba(245,158,11,0.20)' : 'rgba(34,197,94,0.18)';

export default function MapScreen(){
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const mode: 'emo'|'pulse' = route?.params?.mode ?? 'emo';

  const { mood } = useMood();
  const { level } = usePulse();
  const { notifications } = useNotifications();

  const mapRef = useRef<MapView>(null);
  const [user, setUser] = useState<{lat:number,lng:number}|null>(null);

  useEffect(()=>{ (async()=>{
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status === 'granted') {
      const loc = await Location.getCurrentPositionAsync({});
      const lat = loc.coords.latitude, lng = loc.coords.longitude;
      setUser({lat,lng});
      mapRef.current?.animateToRegion({ latitude:lat, longitude:lng, latitudeDelta:0.05, longitudeDelta:0.05 }, 500);
    } else {
      setUser({ lat: TIRANA.latitude, lng: TIRANA.longitude });
    }
  })(); },[]);

  const emoColor = EMO_COLORS[mood] ?? EMO_COLORS.neutral;

  return (
    <View style={{flex:1, backgroundColor:'#0A0F1E'}}>
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={{flex:1, backgroundColor:'#0A0F1E'}}
        initialRegion={{ latitude: user?.lat ?? TIRANA.latitude, longitude: user?.lng ?? TIRANA.longitude, latitudeDelta:0.05, longitudeDelta:0.05 }}
        showsUserLocation
        rotateEnabled={false}
        pitchEnabled={false}
        showsCompass={false}
        scrollDuringRotateOrZoomEnabled={false}
        loadingEnabled
        moveOnMarkerPress={false}
      >
        {user && mode==='emo' && (
          <Circle center={{ latitude:user.lat, longitude:user.lng }} radius={600} fillColor={emoColor+'33'} strokeColor={emoColor} strokeWidth={2} />
        )}
        {user && mode==='pulse' && (
          <Circle center={{ latitude:user.lat, longitude:user.lng }} radius={400 + level*120} fillColor={pulseFill(level)} strokeColor={pulseColor(level)} strokeWidth={2} />
        )}

        {notifications.map(n=>(
          <Marker key={n.id} coordinate={{ latitude:n.latitude, longitude:n.longitude }} title={n.type==='emo' ? (n.emotion ?? 'Emotion') : 'Pulse'} description={n.message} />
        ))}
      </MapView>

      <Pressable onPress={()=>navigation.navigate('CreateNotificationModal',{ preset: mode==='emo'?'emo':'pulse' })} style={styles.fab}>
        <Ionicons name="add" size={28} color="#fff" />
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  fab:{ position:'absolute', right:20, bottom:90, width:56, height:56, borderRadius:28, backgroundColor:'#7C3AED', justifyContent:'center', alignItems:'center', shadowColor:'#000', shadowOpacity:0.3, shadowRadius:12, shadowOffset:{width:0,height:6} }
});
