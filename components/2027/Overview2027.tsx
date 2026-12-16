'use client';

import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import SectionHeading from './SectionHeading';

export default function Overview2027() {
  const { t } = useTranslation();

  return (
    <section id="overview" className="relative overflow-hidden py-20 md:py-28">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image src="/assets/images/about-hero.jpg" alt="" fill className="object-cover object-center" quality={60} sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-br from-bmhw-green/90 via-bmhw-earth/85 to-bmhw-earth/95" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading>{t('y2027.overview.title')}</SectionHeading>
        <p className="text-lg md:text-xl text-stone-100 leading-relaxed text-center">{t('y2027.overview.text')}</p>
        <p className="mt-8 rounded-2xl border border-bmhw-amber/40 bg-bmhw-earth/70 px-6 py-5 text-center shadow-2xl">
          <span className="block text-sm md:text-base font-semibold text-stone-200">{t('y2027.overview.themeLabel')}</span>
          <strong className="block mt-1 text-xl md:text-2xl text-bmhw-amber leading-snug">{t('y2027.overview.theme')}</strong>
        </p>
      </div>
    </section>
  );
}
