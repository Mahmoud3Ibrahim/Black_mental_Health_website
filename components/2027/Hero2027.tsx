'use client';

import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import LanguageToggle from '@/components/LanguageToggle';
import { EVENTBRITE_URL } from '@/lib/event2027';

const BANNER = '/assets/images/welcome-2027.webp';

export default function Hero2027() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-bmhw-green via-bmhw-earth to-bmhw-black">
      {/* The banner carries the title, logos and anniversary badges as artwork. */}
      <h1 className="sr-only">{t('y2027.hero.title')}</h1>

      <div className="relative z-10 overflow-hidden bg-white">
        {/* Blurred copy fills the sides when the viewport is wider than the banner. */}
        <Image src={BANNER} alt="" fill className="scale-110 object-cover blur-2xl" sizes="640px" quality={50} />
        <Image
          src={BANNER}
          alt={t('y2027.hero.bannerAlt')}
          width={1800}
          height={896}
          className="relative mx-auto h-auto w-full sm:w-[min(100%,165svh)]"
          priority
          quality={90}
          sizes="100vw"
        />
        <LanguageToggle className="!absolute right-3 top-3 sm:right-8 sm:top-6 z-20 text-sm sm:text-base" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-6 pb-16 flex flex-col items-center gap-6">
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
            className="border-2 border-white text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-white hover:text-bmhw-black transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/70"
          >
            {t('nav.agenda')}
          </a>
        </div>
        <div className="space-y-1">
          <p className="text-base sm:text-lg md:text-xl text-white font-bold text-balance">{t('y2027.hero.date')}</p>
          <p className="text-sm sm:text-base md:text-lg text-stone-200 font-semibold text-balance">{t('y2027.venue')}</p>
        </div>
      </div>
    </section>
  );
}
