import { getApps, getApp, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { firebaseConfig } from '@/config/firebase';

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Auth pa importin "firebase/auth/react-native" (in-memory persistence)
export const auth = getAuth(app);
