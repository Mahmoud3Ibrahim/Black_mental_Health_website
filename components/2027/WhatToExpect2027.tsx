'use client';

import { useTranslation } from 'react-i18next';
import SectionHeading from './SectionHeading';

export default function WhatToExpect2027() {
  const { t } = useTranslation();
  const items = t('y2027.expect.items', { returnObjects: true }) as Array<{ title: string; text: string }>;

  return (
    <section id="what-to-expect" className="bg-white py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading intro={t('y2027.expect.intro')}>{t('y2027.expect.title')}</SectionHeading>
        <ul className="grid gap-5 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item.title} className="rounded-2xl border-t-8 border-bmhw-mint bg-bmhw-cream p-6 md:p-8 shadow-sm">
              <h3 className="text-xl md:text-2xl font-bold text-bmhw-teal">{item.title}</h3>
              <p className="mt-2 text-base md:text-lg text-bmhw-ink/80 leading-relaxed">{item.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center text-lg font-semibold text-bmhw-teal">{t('y2027.expect.bilingual')}</p>
      </div>
    </section>
  );
}
