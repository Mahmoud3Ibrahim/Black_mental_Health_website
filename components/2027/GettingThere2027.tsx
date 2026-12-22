'use client';

import { useTranslation } from 'react-i18next';
import SectionHeading from './SectionHeading';
import { MAPS_DIRECTIONS_URL, MAPS_EMBED_URL } from '@/lib/event2027';

export default function GettingThere2027() {
  const { t } = useTranslation();

  return (
    <section id="getting-there" className="bg-bmhw-cream py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading>{t('y2027.there.title')}</SectionHeading>
        <div className="grid gap-8 md:grid-cols-[1fr_1.4fr] items-center">
          <div className="text-center md:text-left">
            <p className="text-xl font-bold text-bmhw-ink">{t('y2027.there.venue')}</p>
            <p className="mt-1 text-lg text-bmhw-ink/80">{t('y2027.there.address')}</p>
            <p className="mt-4 text-lg font-semibold text-bmhw-teal">{t('y2027.there.notes')}</p>
            <a
              href={MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-full border-2 border-bmhw-teal px-7 py-3 text-base font-bold text-bmhw-teal transition hover:bg-bmhw-teal hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-bmhw-teal/40"
            >
              {t('y2027.there.directions')}
            </a>
          </div>
          <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-md ring-1 ring-bmhw-teal/20">
            <iframe
              src={MAPS_EMBED_URL}
              title={t('y2027.there.mapTitle')}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
