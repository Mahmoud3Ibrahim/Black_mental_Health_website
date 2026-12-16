'use client';

import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import SectionHeading from './SectionHeading';
import { EVENTBRITE_URL, MAPS_URL } from '@/lib/event2027';

export default function Agenda2027() {
  const { t } = useTranslation();
  const items = t('y2027.agenda.items', { returnObjects: true }) as Array<{ title: string; place?: string }>;

  return (
    <section id="agenda" className="relative overflow-hidden py-20 md:py-28">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image src="/assets/images/conference-hero.jpg" alt="" fill className="object-cover object-center" quality={60} sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-br from-bmhw-earth/95 via-bmhw-black/80 to-bmhw-green/90" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading>{t('y2027.agenda.title')}</SectionHeading>

        <div className="rounded-2xl border border-bmhw-amber/40 bg-bmhw-earth/80 p-6 md:p-10 shadow-2xl">
          <h3 className="text-2xl md:text-3xl font-bold text-white leading-snug">{t('y2027.agenda.day')}</h3>
          <p className="mt-3 text-lg font-semibold text-bmhw-amber">{t('y2027.agenda.time')}</p>
          <p className="mt-1 text-stone-200">
            {t('y2027.venue')}
            <br />
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1 font-semibold text-bmhw-amber underline underline-offset-4 hover:text-yellow-400"
            >
              {t('y2027.agenda.map')}
            </a>
          </p>

          <ul className="mt-8 divide-y divide-bmhw-amber/20 border-t border-bmhw-amber/20">
            {items.map((item) => (
              <li key={item.title} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <span className="text-lg font-semibold text-white">{item.title}</span>
                {item.place && <span className="text-base text-stone-300 sm:text-right">{item.place}</span>}
              </li>
            ))}
          </ul>

          <p className="mt-6 rounded-xl bg-bmhw-green px-5 py-4 text-lg text-white">
            <strong>{t('y2027.agenda.headlinerLabel')}</strong> {t('y2027.agenda.headliner')}
          </p>
        </div>

        <p className="mt-6 rounded-2xl border-2 border-dashed border-bmhw-amber/50 bg-bmhw-black/50 px-6 py-8 text-center">
          <strong className="block text-xl md:text-2xl text-white">{t('y2027.agenda.moreTitle')}</strong>
          <span className="mt-1 block text-base md:text-lg text-stone-300">{t('y2027.agenda.moreText')}</span>
        </p>

        <div className="mt-10 text-center">
          <a
            href={EVENTBRITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-bmhw-amber text-bmhw-black px-10 py-4 rounded-full text-lg font-bold shadow-2xl hover:bg-yellow-400 transition-all duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/70"
          >
            {t('nav.register')}
          </a>
        </div>
      </div>
    </section>
  );
}
