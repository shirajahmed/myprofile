export const metadata = {
  title: 'GraphQL Query Formatter & Minifier - Free Dev Tool',
  description:
    'Format, minify, and inspect variables inside GraphQL queries, mutations, and schema definitions 100% client-side.',
  keywords: 'graphql formatter, graphql beautifier, graphql minifier, shopify storefront graphql, developer tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/graphql-formatter' },
  openGraph: {
    title: 'GraphQL Query Formatter & Minifier | Shiraj Ahmed',
    description: 'Cleanly format/minify GraphQL queries and extract $variables automatically.',
    url: 'https://shirajahmed.com/tools/graphql-formatter',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'GraphQL Formatter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GraphQL Query Formatter & Minifier',
    description: 'Format/minify GraphQL queries and inspect declared variables.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'GraphQL Query Formatter & Minifier',
  url: 'https://shirajahmed.com/tools/graphql-formatter',
  description: 'Client-side GraphQL query formatter, minifier, and variable extractor.',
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
