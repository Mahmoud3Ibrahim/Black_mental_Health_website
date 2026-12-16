import { EVENTBRITE_URL } from '@/lib/event2027';

export default function StructuredData() {
  // Static structured data - works for both languages
  const eventData = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: 'Black Mental Health Week Ottawa 2027',
    description: 'Theme: Mental Health Across Identities, Life Stages and Sectors. A week-long series of events dedicated to celebrating, supporting, and strengthening Black mental wellness in our community.',
    startDate: '2027-03-01T09:00:00-05:00',
    endDate: '2027-03-01T16:00:00-05:00',
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: 'Ottawa Conference and Event Centre',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '200 Coventry Rd',
        addressLocality: 'Ottawa',
        addressRegion: 'ON',
        postalCode: 'K1K 4S3',
        addressCountry: 'CA',
      },
    },
    organizer: {
      '@type': 'Organization',
      name: 'Ottawa Black Mental Health Coalition',
      email: 'ottawabmhcoalition@gmail.com',
      url: 'https://bmhw2026.vercel.app',
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'CAD',
      availability: 'https://schema.org/InStock',
      url: EVENTBRITE_URL,
    },
    image: 'https://bmhw2026.vercel.app/assets/images/og-banner-2027.jpg',
    inLanguage: ['en-CA', 'fr-CA'],
  };

  const organizationData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Ottawa Black Mental Health Coalition',
    url: 'https://bmhw2026.vercel.app',
    logo: 'https://bmhw2026.vercel.app/assets/logos/obmh-en.png',
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'ottawabmhcoalition@gmail.com',
      contactType: 'Customer Service',
    },
    sameAs: [
      'https://www.facebook.com/OBMHC',
      'https://www.linkedin.com/company/ottawa-black-mental-health-coalition/',
      'https://www.instagram.com/obmh.c/',
    ],
  };

  // Events section structured data
  const eventsSectionData = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Mental Health Week Events',
    description: 'A series of events focused on advancing culturally responsive mental health care for Black communities',
    itemListElement: [
      {
        '@type': 'Event',
        name: 'Advancing Culturally Responsive Mental Health Care for Black Communities',
        description: 'Explore ways to strengthen provider capacity to support culturally safe mental health care. Consider how structural factors shape mental health and suicide risk. Discover how local partners are working to reduce barriers and improve access to mental health services.',
        startDate: '2026-03-06T10:30:00-05:00',
        endDate: '2026-03-06T11:30:00-05:00',
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
        location: {
          '@type': 'VirtualLocation',
          name: 'Microsoft Teams',
          url: 'https://forms.office.com/pages/responsepage.aspx?id=TpCCSqK9H0GJv8J47HmG0YZMu86KmyFLqItqcdxBWBtUNlM0TjhETVQ1Mk5QTjA0N1A3NEEzOVgyMC4u&route=shorturl',
        },
        organizer: {
          '@type': 'Organization',
          name: 'Ottawa Black Mental Health Coalition',
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'CAD',
          availability: 'https://schema.org/InStock',
          url: 'https://forms.office.com/pages/responsepage.aspx?id=TpCCSqK9H0GJv8J47HmG0YZMu86KmyFLqItqcdxBWBtUNlM0TjhETVQ1Mk5QTjA0N1A3NEEzOVgyMC4u&route=shorturl',
        },
        inLanguage: ['en-CA', 'fr-CA'],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventsSectionData) }}
      />
    </>
  );
}

