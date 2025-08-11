import { initializeApp, getApps, getApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence, fetchSignInMethodsForEmail } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const firebaseConfig = {
  apiKey: 'AIzaSyAWi7zhrNVmJsb8NMvBWdLge1KY0XlLMrY',
  authDomain: 'livepulse-c50eb.firebaseapp.com',
  projectId: 'livepulse-c50eb',
  storageBucket: 'livepulse-c50eb.appspot.com',
  messagingSenderId: '800597340239',
  appId: '1:800597340239:web:0e87cab6ff5217696f3a3a',
};

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// RN persistence (parandalon sjellje të çuditshme në RN)
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// DEBUG
// Këto do t’i shohësh në Metro logs kur hapet app-i
console.log('[Firebase][debug] project', (getApp().options as any).projectId);
