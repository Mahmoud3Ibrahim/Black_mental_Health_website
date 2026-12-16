'use client';

import { useTranslation } from 'react-i18next';
import SectionHeading from './SectionHeading';

export default function Faq2027() {
  const { t } = useTranslation();
  const items = t('y2027.faq.items', { returnObjects: true }) as Array<{ question: string; answer: string }>;

  return (
    <section id="faq" className="relative overflow-hidden py-20 md:py-28 bg-gradient-to-br from-bmhw-green via-bmhw-earth to-bmhw-earth">
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading>{t('faq.title')}</SectionHeading>
        <div className="space-y-4">
          {items.map((item, index) => (
            <details
              key={index}
              className="group rounded-xl border border-bmhw-amber/30 bg-bmhw-earth/80 shadow-md transition-colors hover:border-bmhw-amber"
            >
              <summary className="flex items-center justify-between gap-4 rounded-xl p-5 list-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bmhw-amber">
                <span className="text-lg font-semibold text-white leading-snug">{item.question}</span>
                <svg
                  className="w-5 h-5 flex-shrink-0 text-bmhw-amber transition-transform duration-300 group-open:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <p className="px-5 pb-5 text-base md:text-lg text-stone-200 leading-relaxed">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
