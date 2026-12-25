export const metadata = {
  title: 'Free Image Compressor & Resizer (WebP / JPEG / PNG)',
  description:
    'Compress and resize images locally in your browser using HTML5 Canvas. Compare before/after file size and download WebP, JPEG, or PNG — zero uploads.',
  keywords: 'image compressor, resize image online, webp converter, compress jpg client side, free image tool',
  alternates: { canonical: 'https://shirajahmed.com/tools/image-compressor' },
  openGraph: {
    title: 'Free Image Compressor & Resizer | Shiraj Ahmed',
    description: 'Compress and convert images to WebP/JPEG/PNG locally — files never leave your device.',
    url: 'https://shirajahmed.com/tools/image-compressor',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'Image Compressor & Resizer' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Image Compressor & Resizer',
    description: 'Private client-side image compression and WebP conversion.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Free Image Compressor & Resizer',
  url: 'https://shirajahmed.com/tools/image-compressor',
  description: 'Client-side HTML5 Canvas image compressor, resizer, and format converter.',
  applicationCategory: 'MultimediaApplication',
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
