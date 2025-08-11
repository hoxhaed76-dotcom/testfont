export default {
  expo: {
    name: 'LivePulse',
    slug: 'testfont',
    scheme: 'livepulse',
    extra: {
      eas: { projectId: '7ecdc7aa-8bd4-4ef2-94bd-0684d58b2825' },
      // Firebase (nga .env)
      FIREBASE_API_KEY: process.env.FIREBASE_API_KEY,
      FIREBASE_AUTH_DOMAIN: process.env.FIREBASE_AUTH_DOMAIN,
      FIREBASE_PROJECT_ID: process.env.FIREBASE_PROJECT_ID,
      FIREBASE_STORAGE_BUCKET: process.env.FIREBASE_STORAGE_BUCKET,
      FIREBASE_MESSAGING_SENDER_ID: process.env.FIREBASE_MESSAGING_SENDER_ID,
      FIREBASE_APP_ID: process.env.FIREBASE_APP_ID,
      // Dev auto-auth (opsionale)
      DEV_AUTO_AUTH_EMAIL: process.env.DEV_AUTO_AUTH_EMAIL,
      DEV_AUTO_AUTH_PASSWORD: process.env.DEV_AUTO_AUTH_PASSWORD,
    },
    ios: { supportsTablet: true },
    android: { adaptiveIcon: { backgroundColor: '#ffffff' } },
    plugins: ['expo-notifications'],
  },
};
