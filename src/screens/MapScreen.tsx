import React, { useEffect, useMemo, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ActivityIndicator, Platform } from 'react-native';
import MapView, { Marker, Circle, PROVIDER_GOOGLE, Region } from 'react-native-maps';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/context/ThemeContext';
import { useRoute, useNavigation } from '@react-navigation/native';

type Mode = 'emo' | 'pulse' | undefined;

export default function MapScreen() {
  const { themeColors } = useTheme();
  const route = useRoute<any>();
  const navigation = useNavigation<any>();

  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pins, setPins] = useState<Array<{ id: string; title: string; message?: string; lat: number; lng: number; type?: Mode }>>([]);

  const mode: Mode = route?.params?.mode;

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setError('Location permission denied');
        return;
      }
      const pos = await Location.getCurrentPositionAsync({});
      setLocation(pos);
    })();
  }, []);

  // prano pin-in e sapo krijuar (nëse vjen nga modal)
  useEffect(() => {
    const newPin = route?.params?.newPin;
    if (newPin && newPin.lat && newPin.lng) {
      setPins(prev => [{ id: Date.now().toString(), ...newPin }, ...prev]);
      // heq newPin nga params që të mos ri-shtohet
      navigation.setParams({ ...route.params, newPin: undefined });
    }
  }, [route?.params?.newPin]);

  const region: Region | undefined = useMemo(() => {
    if (!location) return undefined;
    return {
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
      latitudeDelta: 0.015,
      longitudeDelta: 0.012,
    };
  }, [location]);

  const stroke = mode === 'emo' ? 'rgba(244,63,94,0.9)' : 'rgba(59,130,246,0.9)';
  const fill   = mode === 'emo' ? 'rgba(244,63,94,0.22)' : 'rgba(59,130,246,0.22)';

  if (!location || !region) {
    return (
      <View style={[styles.center, { backgroundColor: themeColors.colors.background }]}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <View style={styles.flex}>
      <MapView
        style={StyleSheet.absoluteFill}
        provider={PROVIDER_GOOGLE}
        initialRegion={region}
        showsUserLocation
        showsMyLocationButton={Platform.OS === 'android'}
      >
        {/* Overlay i zonës në varësi të mode */}
        {mode && (
          <Circle
            center={{ latitude: region.latitude, longitude: region.longitude }}
            radius={500}
            strokeWidth={2}
            strokeColor={stroke}
            fillColor={fill}
          />
        )}

        {/* Markers për njoftime/ndjesi të postuara nga modal */}
        {pins.map(p => (
          <Marker
            key={p.id}
            coordinate={{ latitude: p.lat, longitude: p.lng }}
            title={p.title}
            description={p.message}
            pinColor={p.type === 'emo' ? '#ef4444' : '#3b82f6'}
          />
        ))}
      </MapView>

      {/* FAB për të hapur modalin (glass form) */}
      <View style={styles.fabWrap}>
        <TouchableOpacity
          onPress={() => navigation.navigate('CreateNotificationModal', { preset: mode })}
          activeOpacity={0.9}
          style={[styles.fab, { backgroundColor: themeColors.colors.primary }]}
        >
          <Ionicons name="add" size={28} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  fabWrap: { position: 'absolute', right: 18, bottom: 28 },
  fab: {
    width: 56, height: 56, borderRadius: 28,
    alignItems: 'center', justifyContent: 'center',
    elevation: 6, shadowColor: '#000',
  },
});
