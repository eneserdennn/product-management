import { initReactI18next } from 'react-i18next';
import i18n from 'i18next';
import tr_TR from './tr_TR';

const resources = {
  tr_TR: {
    translation: tr_TR,
  },
};

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    lng: 'tr_TR',
    fallbackLng: 'tr_TR',
    interpolation: {
      escapeValue: false,
    },
  });
}

export default i18n;
