export const metadata = {
  title: 'SVG Optimizer & React JSX Converter - Free Dev Tool',
  description:
    'Clean up raw SVG markup by stripping comments/metadata and convert SVG attributes to React/JSX component code instantly.',
  keywords: 'svg to jsx, svg to react, svg optimizer, svgo alternative, frontend developer tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/svg-to-jsx' },
  openGraph: {
    title: 'SVG Optimizer & React JSX Converter | Shiraj Ahmed',
    description: 'Optimize raw SVG markup and convert it into clean React JSX components.',
    url: 'https://shirajahmed.com/tools/svg-to-jsx',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'SVG to JSX Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SVG Optimizer & React JSX Converter',
    description: 'Clean raw SVGs and convert class/stroke-width attributes to React JSX.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'SVG Optimizer & React JSX Converter',
  url: 'https://shirajahmed.com/tools/svg-to-jsx',
  description: 'Client-side SVG cleaner and React JSX component converter.',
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
