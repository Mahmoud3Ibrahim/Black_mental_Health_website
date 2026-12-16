'use client';

import { useTranslation } from 'react-i18next';
import SectionHeading from './SectionHeading';

export default function Highlights2026Heading() {
  const { t } = useTranslation();

  return (
    <div id="highlights-2026" className="bg-bmhw-black px-4 pt-16 md:pt-20">
      <SectionHeading>{t('y2027.highlights.title')}</SectionHeading>
    </div>
  );
}
