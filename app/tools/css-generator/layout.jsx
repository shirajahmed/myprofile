export const metadata = {
  title: 'CSS Box-Shadow & Gradient Generator - Free Dev Tool',
  description:
    'Visually design CSS box-shadows and linear/radial gradients with live preview and one-click copy CSS or Tailwind snippets.',
  keywords: 'css box shadow generator, css gradient generator, tailwind shadow, css generator, frontend tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/css-generator' },
  openGraph: {
    title: 'CSS Box-Shadow & Gradient Generator | Shiraj Ahmed',
    description: 'Interactive visual CSS shadow and gradient builder with instant code export.',
    url: 'https://shirajahmed.com/tools/css-generator',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'CSS Generator Tool' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CSS Box-Shadow & Gradient Generator',
    description: 'Design CSS shadows & gradients visually and copy production CSS.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'CSS Box-Shadow & Gradient Generator',
  url: 'https://shirajahmed.com/tools/css-generator',
  description: 'Visual CSS box-shadow and linear gradient generator with live preview.',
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
