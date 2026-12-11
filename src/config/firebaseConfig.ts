import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from 'firebase/app';
import * as fa from 'firebase/auth';
import { Platform } from 'react-native';
import { getFirestore } from 'firebase/firestore';

const missing = ['API_KEY', 'AUTH_DOMAIN', 'PROJECT_ID', 'APP_ID'].filter(
  (k) => !process.env[`EXPO_PUBLIC_FIREBASE_${k}`] || process.env[`EXPO_PUBLIC_FIREBASE_${k}`]!.startsWith('your_'),
);
if (missing.length) {
  console.warn(`Firebase config missing in .env: ${missing.map((k) => `EXPO_PUBLIC_FIREBASE_${k}`).join(', ')}`);
}

const app = initializeApp({
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
});

export const auth = Platform.OS === 'web'
  ? fa.getAuth(app)
  : fa.initializeAuth(app, { persistence: (fa as any).getReactNativePersistence(AsyncStorage) });
export const db = getFirestore(app);
