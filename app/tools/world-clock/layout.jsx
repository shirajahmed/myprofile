export const metadata = {
  title: 'World Clock & Meeting Time Planner - Timezone Tool',
  description:
    'Compare global timezones (IST, EST, PST, GMT, CET, JST, AEST) side by side and slide hours to pick the best remote meeting time.',
  keywords: 'world clock, meeting time planner, timezone converter, ist to est, remote team clock',
  alternates: { canonical: 'https://shirajahmed.com/tools/world-clock' },
  openGraph: {
    title: 'World Clock & Meeting Time Planner | Shiraj Ahmed',
    description: 'Compare multiple timezones live and find fair meeting slots across remote teams.',
    url: 'https://shirajahmed.com/tools/world-clock',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'World Clock Planner' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'World Clock & Meeting Time Planner',
    description: 'Side-by-side timezone comparison with hour-offset meeting slider.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'World Clock & Meeting Time Planner',
  url: 'https://shirajahmed.com/tools/world-clock',
  description: 'Live global timezone clock and meeting overlap planner for remote teams.',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: { '@type': 'Person', name: 'Shiraj Ahmed' },
};

export default function Layout({ children }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  );
}
