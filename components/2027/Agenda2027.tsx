'use client';

import { useTranslation } from 'react-i18next';
import SectionHeading from './SectionHeading';
import RegisterButton from './RegisterButton';

export default function Agenda2027() {
  const { t } = useTranslation();
  const items = t('y2027.agenda.items', { returnObjects: true }) as Array<{ title: string; place?: string }>;

  return (
    <section id="agenda" className="bg-bmhw-cream py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading>{t('y2027.agenda.title')}</SectionHeading>

        <div className="rounded-3xl bg-white p-6 md:p-10 shadow-md">
          <p className="text-lg md:text-xl font-bold text-bmhw-ink">{t('y2027.agenda.day')}</p>
          <p className="mt-1 text-base md:text-lg font-semibold text-bmhw-teal">{t('y2027.agenda.doors')}</p>

          <ol className="mt-8 space-y-4">
            {items.map((item, index) => (
              <li key={item.title} className="flex items-start gap-4">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bmhw-mint text-lg font-bold text-bmhw-ink"
                  aria-hidden
                >
                  {index + 1}
                </span>
                <span className="pt-1.5 text-lg">
                  <span className="font-semibold text-bmhw-ink">{item.title}</span>
                  {item.place && <span className="text-bmhw-ink/70">, {item.place}</span>}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-10 text-center">
          <RegisterButton>{t('y2027.agenda.cta')}</RegisterButton>
        </div>
      </div>
    </section>
  );
}
