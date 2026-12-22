'use client';

import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import Link from 'next/link';
import LanguageToggle from '@/components/LanguageToggle';
import RegisterButton from './RegisterButton';

export default function Hero2027() {
  const { t, i18n } = useTranslation();
  const isFr = i18n.resolvedLanguage === 'fr';

  return (
    <section className="bg-bmhw-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-4 sm:pt-6 flex items-center justify-between">
        <Link
          href="/"
          aria-label={t('nav.home')}
          className="relative block h-20 w-20 sm:h-24 sm:w-24 lg:h-28 lg:w-28 rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-bmhw-teal/50"
        >
          <Image
            src={isFr ? '/assets/logos/obmh-fr.png' : '/assets/logos/obmh-en.png'}
            alt={isFr ? "Coalition pour la Santé Mentale des Noir.e.s d'Ottawa" : 'Ottawa Black Mental Health Coalition'}
            fill
            className={`object-contain ${isFr ? 'scale-125 origin-left' : ''}`}
            priority
            sizes="112px"
          />
        </Link>
        <LanguageToggle className="text-sm sm:text-base" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10 md:py-16 grid gap-10 lg:grid-cols-[1.1fr_1fr] items-center">
        <div className="text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-bmhw-ink leading-tight text-balance">
            {t('y2027.hero.title')}
          </h1>
          <p className="mt-5 text-xl sm:text-2xl font-semibold text-bmhw-teal leading-snug text-balance">
            {t('y2027.hero.theme')}
          </p>
          <p className="mt-5 text-lg text-bmhw-ink/80 leading-relaxed max-w-2xl mx-auto lg:mx-0">{t('y2027.hero.text')}</p>

          <div className="mt-7 border-l-4 border-bmhw-mint pl-4 text-left inline-block">
            <p className="text-lg font-bold text-bmhw-ink">{t('y2027.hero.date')}</p>
            <p className="text-base text-bmhw-ink/80">{t('y2027.hero.venue')}</p>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-5">
            <RegisterButton>{t('y2027.hero.register')}</RegisterButton>
            <span className="text-base font-semibold text-bmhw-teal">{t('y2027.hero.free')}</span>
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-xl ring-8 ring-bmhw-mint/60">
          <Image
            src="/assets/images/hero.jpg"
            alt=""
            fill
            priority
            quality={75}
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
        </div>
      </div>
    </section>
  );
}
