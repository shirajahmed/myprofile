export const metadata = {
  title: 'README.md & GitHub Badge Builder - Free Dev Tool',
  description:
    'Compose polished GitHub README.md files with shields.io badges, tech stack pills, install commands, and live Markdown export.',
  keywords: 'readme generator, github readme builder, shields io badge generator, markdown readme creator, developer tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/readme-builder' },
  openGraph: {
    title: 'README.md & GitHub Badge Builder | Shiraj Ahmed',
    description: 'Build clean GitHub README files with badges and sections in seconds.',
    url: 'https://shirajahmed.com/tools/readme-builder',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'README Builder Tool' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'README.md & GitHub Badge Builder',
    description: 'Generate polished README.md files with shields.io badges.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'README.md & GitHub Badge Builder',
  url: 'https://shirajahmed.com/tools/readme-builder',
  description: 'Client-side GitHub README.md generator with shields.io badges and .md export.',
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
