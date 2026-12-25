export const metadata = {
  title: 'Shopify Section Schema Generator - Liquid OS 2.0 Tool',
  description:
    'Visually build valid Shopify Online Store 2.0 {% schema %} JSON blocks with setting types and ready-to-paste Liquid tags.',
  keywords: 'shopify schema generator, shopify liquid schema builder, online store 2.0 section schema, shopify developer tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/shopify-schema-generator' },
  openGraph: {
    title: 'Shopify Section {% schema %} Generator | Shiraj Ahmed',
    description: 'Build valid Shopify Online Store 2.0 section schemas and Liquid markup visually.',
    url: 'https://shirajahmed.com/tools/shopify-schema-generator',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'Shopify Schema Generator' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shopify Section {% schema %} Generator',
    description: 'Generate valid Shopify OS 2.0 section schema JSON and Liquid tags.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Shopify Section Schema Generator',
  url: 'https://shirajahmed.com/tools/shopify-schema-generator',
  description: 'Visual builder for Shopify Online Store 2.0 {% schema %} JSON and Liquid section markup.',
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
