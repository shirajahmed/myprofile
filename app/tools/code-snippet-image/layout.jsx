export const metadata = {
  title: 'Code Snippet Image Generator - Carbon Style PNG Export',
  description:
    'Create beautiful shareable code snippet images with macOS window chrome, custom gradient backdrops, and high-DPI PNG export for LinkedIn, X, and blogs.',
  keywords: 'code snippet image generator, carbon alternative, code screenshot tool, share code png, developer tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/code-snippet-image' },
  openGraph: {
    title: 'Code Snippet Image Generator | Shiraj Ahmed',
    description: 'Turn code snippets into crisp, shareable PNG images in your browser.',
    url: 'https://shirajahmed.com/tools/code-snippet-image',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'Code Snippet Image Generator' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Code Snippet Image Generator',
    description: 'Generate sleek Carbon-style code screenshots as high-res PNGs.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Code Snippet Image Generator',
  url: 'https://shirajahmed.com/tools/code-snippet-image',
  description: 'Client-side code snippet image generator with gradient frames and PNG export.',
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
