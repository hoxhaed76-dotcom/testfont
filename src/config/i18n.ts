import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '../services/i18n/locales/en.json';
import fr from '../services/i18n/locales/fr.json';

i18n
  .use(initReactI18next)
  .init({
    compatibilityJSON: 'v3',
    resources: {
      en: { translation: en },
      fr: { translation: fr },
    },
    lng: 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  });

export default i18n;
