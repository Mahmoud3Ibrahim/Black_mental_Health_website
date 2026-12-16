'use client';

import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import Link from 'next/link';
import LanguageToggle from '@/components/LanguageToggle';
import { EVENTBRITE_URL } from '@/lib/event2027';

export default function Hero2027() {
  const { t, i18n } = useTranslation();
  const isFr = i18n.resolvedLanguage === 'fr';

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/assets/images/hero.jpg"
          alt=""
          fill
          className="object-cover object-center"
          priority
          quality={75}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-bmhw-earth/90 via-bmhw-earth/70 to-bmhw-green/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-bmhw-black via-transparent to-bmhw-black/40" />
      </div>

      <div className="absolute inset-x-0 top-4 sm:top-6 px-4 sm:px-10 lg:px-16 flex items-start justify-between z-30">
        <Link
          href="/"
          aria-label={t('nav.home')}
          className="relative block w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-bmhw-gold/70 rounded-full"
        >
          <span className="absolute inset-0 rounded-full bg-white/70 blur-3xl opacity-80" aria-hidden="true" />
          <Image
            src={isFr ? '/assets/logos/obmh-fr.png' : '/assets/logos/obmh-en.png'}
            alt={isFr ? "Coalition pour la Santé Mentale des Noir.e.s d'Ottawa" : 'Ottawa Black Mental Health Coalition'}
            fill
            className={`object-contain ${isFr ? 'md:scale-[1.3] origin-left' : ''}`}
            style={{
              filter:
                'drop-shadow(0 12px 25px rgba(255, 255, 255, 0.95)) drop-shadow(0 0 35px rgba(255, 255, 255, 0.85))',
            }}
            priority
            sizes="(max-width: 640px) 96px, (max-width: 1024px) 128px, 160px"
          />
        </Link>
        <LanguageToggle className="text-sm sm:text-base shadow-white/30" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-36 sm:pt-44 pb-16 space-y-6 md:space-y-8">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight drop-shadow-2xl text-balance">
          {t('y2027.hero.title')}
        </h1>

        <p className="inline-block bg-bmhw-amber text-bmhw-black px-6 py-3 sm:px-8 rounded-2xl shadow-2xl leading-snug">
          <strong className="block text-lg sm:text-xl md:text-2xl">{t('y2027.hero.badgeTitle')}</strong>
          <span className="block text-base sm:text-lg italic">{t('y2027.hero.badgeText')}</span>
        </p>

        <div className="space-y-1">
          <p className="text-base sm:text-lg md:text-xl text-bmhw-amber font-bold drop-shadow-lg text-balance">
            {t('y2027.hero.date')}
          </p>
          <p className="text-sm sm:text-base md:text-lg text-stone-200 font-semibold drop-shadow-lg">
            {t('y2027.venue')}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href={EVENTBRITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-bmhw-amber text-bmhw-black px-10 py-4 rounded-full text-lg font-bold shadow-2xl hover:bg-yellow-400 transition-all duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/70"
          >
            {t('nav.register')}
          </a>
          <a
            href="#agenda"
            className="border-2 border-bmhw-amber text-bmhw-amber px-10 py-4 rounded-full text-lg font-bold hover:bg-bmhw-amber hover:text-bmhw-black transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/70"
          >
            {t('nav.agenda')}
          </a>
        </div>
      </div>
    </section>
  );
}
