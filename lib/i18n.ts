import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import enTranslations from '@/locales/en.json';
import frTranslations from '@/locales/fr.json';

const STORAGE_KEY = 'i18nextLng';

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: enTranslations },
    fr: { translation: frTranslations },
  },
  lng: 'en',
  fallbackLng: 'en',
  supportedLngs: ['en', 'fr'],
  interpolation: {
    escapeValue: false,
  },
});

/** Order: ?lang= in the URL, then the visitor's last choice, then the browser language. */
export function detectLanguage(): 'en' | 'fr' {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage can be blocked; fall through to the browser language.
  }
  const candidates = [new URLSearchParams(window.location.search).get('lang'), saved, ...navigator.languages];
  for (const candidate of candidates) {
    const code = candidate?.slice(0, 2).toLowerCase();
    if (code === 'en' || code === 'fr') return code;
  }
  return 'en';
}

export function saveLanguage(lng: string) {
  try {
    localStorage.setItem(STORAGE_KEY, lng);
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
}

export default i18n;
