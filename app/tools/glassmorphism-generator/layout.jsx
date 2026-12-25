export const metadata = {
  title: 'Glassmorphism & Bento Card CSS Generator',
  description:
    'Visually design glassmorphism cards with live backdrop blur, translucency, border glow, and copy-ready CSS or Tailwind classes.',
  keywords: 'glassmorphism generator, glass css generator, backdrop blur generator, bento card ui, tailwind glassmorphism',
  alternates: { canonical: 'https://shirajahmed.com/tools/glassmorphism-generator' },
  openGraph: {
    title: 'Glassmorphism & Bento Card Generator | Shiraj Ahmed',
    description: 'Interactive frosted-glass UI card designer exporting clean CSS and Tailwind.',
    url: 'https://shirajahmed.com/tools/glassmorphism-generator',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'Glassmorphism Generator' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Glassmorphism & Bento Card Generator',
    description: 'Design frosted-glass UI cards and copy CSS/Tailwind classes.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Glassmorphism & Bento Card Generator',
  url: 'https://shirajahmed.com/tools/glassmorphism-generator',
  description: 'Visual CSS glassmorphism card builder with live preview and code export.',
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
