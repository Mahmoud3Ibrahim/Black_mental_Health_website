'use client';

import { useTranslation } from 'react-i18next';
import RegisterButton from './RegisterButton';

export default function ClosingBand2027() {
  const { t } = useTranslation();

  return (
    <section className="bg-bmhw-teal py-14 md:py-20 px-4 text-center">
      <p className="mx-auto max-w-3xl text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-snug text-balance">
        {t('y2027.closing.tagline')}
      </p>
      <div className="mt-8">
        <RegisterButton>{t('y2027.closing.cta')}</RegisterButton>
      </div>
    </section>
  );
}
