'use client';

import { useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n, { detectLanguage, saveLanguage } from '@/lib/i18n';

export default function I18nProvider({ children }: { children: React.ReactNode }) {
  // The server always renders English, so the visitor's language is applied after hydration.
  useEffect(() => {
    const onChange = (lng: string) => {
      document.documentElement.lang = lng;
      saveLanguage(lng);
    };
    i18n.on('languageChanged', onChange);
    const lang = detectLanguage();
    if (lang !== i18n.resolvedLanguage) i18n.changeLanguage(lang);
    return () => i18n.off('languageChanged', onChange);
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
