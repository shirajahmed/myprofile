export const metadata = {
  title: 'Decision Wheel & Random Picker Spinner',
  description:
    'Spin a smooth interactive decision wheel to randomly pick a lunch spot, team presenter, giveaway winner, or brainstorm option.',
  keywords: 'decision wheel, random picker wheel, spin the wheel online, random name picker, free spinner tool',
  alternates: { canonical: 'https://shirajahmed.com/tools/decision-wheel' },
  openGraph: {
    title: 'Decision Wheel & Random Picker | Shiraj Ahmed',
    description: 'Interactive spinning wheel for fair random choices and team standups.',
    url: 'https://shirajahmed.com/tools/decision-wheel',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'Decision Wheel Spinner' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Decision Wheel & Random Picker',
    description: 'Spin a smooth wheel to pick randomly from your custom list.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Decision Wheel & Random Picker',
  url: 'https://shirajahmed.com/tools/decision-wheel',
  description: 'Client-side HTML5 Canvas spinning wheel for random decisions and giveaways.',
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
