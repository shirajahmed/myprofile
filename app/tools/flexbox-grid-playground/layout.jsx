export const metadata = {
  title: 'Interactive CSS Flexbox & Grid Playground',
  description:
    'Visually experiment with CSS Flexbox and Grid properties (direction, justify, align, gap, columns) and copy exact CSS code.',
  keywords: 'flexbox playground, css grid generator, interactive flexbox, layout generator, frontend tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/flexbox-grid-playground' },
  openGraph: {
    title: 'Flexbox & Grid Playground | Shiraj Ahmed',
    description: 'Interactive visual CSS Flexbox & Grid playground with copyable CSS.',
    url: 'https://shirajahmed.com/tools/flexbox-grid-playground',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'Flexbox and Grid Playground' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Flexbox & Grid Playground',
    description: 'Visually toggle Flexbox & Grid rules and copy production CSS.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Interactive CSS Flexbox & Grid Playground',
  url: 'https://shirajahmed.com/tools/flexbox-grid-playground',
  description: 'Visual CSS Flexbox and Grid layout generator with live preview and code output.',
  applicationCategory: 'DeveloperApplication',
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
