/**
 * Firebase singletons for Expo SDK 49 (RN 0.72) with AsyncStorage persistence.
 * Import from your app:  import { app, auth } from './firebase'
 * IMPORTANT: Do NOT call getAuth() anywhere else; use the exported "auth".
 */
import { initializeApp, getApps, getApp, setLogLevel } from 'firebase/app';
import { initializeAuth, getAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY!,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN!,
  projectId: process.env.FIREBASE_PROJECT_ID!,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET!,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID!,
  appId: process.env.FIREBASE_APP_ID!,
};

// Qetëso log-et në dev (opsionale)
if (__DEV__) setLogLevel('error');

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

const isReactNative = Platform.OS === 'ios' || Platform.OS === 'android';

// Në RN përdor initializeAuth me AsyncStorage. Me Fast Refresh, initializeAuth mund të jetë thirrur,
// prandaj e kapim me try/catch dhe në atë rast marrim instancën ekzistuese me getAuth(app).
export const auth = isReactNative
  ? (() => {
      try {
        return initializeAuth(app, {
          persistence: getReactNativePersistence(AsyncStorage),
        });
      } catch {
        return getAuth(app);
      }
    })()
  : getAuth(app);
