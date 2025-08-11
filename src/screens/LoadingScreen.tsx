import React from 'react';
import { SafeAreaView, View, Text, ActivityIndicator, StyleSheet, Dimensions, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');
// Dizajni yt është 1242×2436 px ≈ 414×812 pt → përdorim këto si bazë për shkallim
const guidelineBaseWidth = 414;
const guidelineBaseHeight = 812;
const scale = (s: number) => (width / guidelineBaseWidth) * s;
const vScale = (s: number) => (height / guidelineBaseHeight) * s;

type Props = { message?: string };

const LoadingScreen: React.FC<Props> = ({ message = 'Loading…' }) => {
  return (
    <LinearGradient
      colors={['#5A31D5', '#6831D5']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <Text style={styles.title}>LivePulse</Text>
          <ActivityIndicator size="large" color="#fff" style={styles.spinner} />
          <Text style={styles.subtitle}>{message}</Text>
        </View>

        {/* Watermark opsional me përmasat e kanvasit — hiqe nëse s’e do */}
        <Text style={styles.watermark}>1242 × 2436</Text>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  safe: { flex: 1, paddingHorizontal: scale(24), justifyContent: 'space-between' },
  center: { alignItems: 'center', marginTop: vScale(120) },
  title: {
    fontSize: scale(36),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  spinner: { marginTop: vScale(28) },
  subtitle: {
    marginTop: vScale(12),
    color: 'rgba(255,255,255,0.9)',
    fontSize: scale(16),
  },
  watermark: {
    textAlign: 'center',
    marginBottom: vScale(32),
    color: 'rgba(255,255,255,0.6)',
    fontSize: scale(20),
  },
});

export default LoadingScreen;
