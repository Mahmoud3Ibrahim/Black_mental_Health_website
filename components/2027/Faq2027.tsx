'use client';

import { useTranslation } from 'react-i18next';
import SectionHeading from './SectionHeading';

export default function Faq2027() {
  const { t } = useTranslation();
  const items = t('y2027.faq.items', { returnObjects: true }) as Array<{ question: string; answer: string }>;

  return (
    <section id="faq" className="bg-white py-16 md:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading>{t('faq.title')}</SectionHeading>
        <div className="space-y-3">
          {items.map((item, index) => (
            <details key={index} className="group rounded-2xl border border-bmhw-teal/20 bg-bmhw-cream open:border-bmhw-teal/50">
              <summary className="flex items-center justify-between gap-4 rounded-2xl p-5 list-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bmhw-teal">
                <span className="text-lg font-semibold text-bmhw-ink leading-snug">{item.question}</span>
                <svg
                  className="h-5 w-5 shrink-0 text-bmhw-teal transition-transform duration-300 group-open:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <p className="px-5 pb-5 text-base md:text-lg text-bmhw-ink/80 leading-relaxed">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
