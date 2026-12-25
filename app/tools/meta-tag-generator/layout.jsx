export const metadata = {
  title: 'Meta Tag & OpenGraph Previewer - SEO Dev Tool',
  description:
    'Preview how your page looks on Google Search and social cards (X/LinkedIn) and generate HTML or Next.js Metadata API snippets.',
  keywords: 'meta tag generator, opengraph preview, seo preview tool, twitter card preview, nextjs metadata generator',
  alternates: { canonical: 'https://shirajahmed.com/tools/meta-tag-generator' },
  openGraph: {
    title: 'Meta Tag & OpenGraph Previewer | Shiraj Ahmed',
    description: 'Live Google SERP & social card preview with copyable HTML and Next.js metadata code.',
    url: 'https://shirajahmed.com/tools/meta-tag-generator',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'Meta Tag & OpenGraph Previewer' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Meta Tag & OpenGraph Previewer',
    description: 'Preview SERP & OpenGraph cards and copy ready-to-use SEO metadata.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Meta Tag & OpenGraph Previewer',
  url: 'https://shirajahmed.com/tools/meta-tag-generator',
  description: 'SEO meta tag and OpenGraph social preview generator outputting HTML and Next.js metadata.',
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
