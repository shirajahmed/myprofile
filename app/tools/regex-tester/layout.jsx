export const metadata = {
  title: 'Regex Tester & Live Match Highlighter',
  description:
    'Test regular expressions live with flags (g, i, m, s), safe match highlighting, capture groups, and common developer presets.',
  keywords: 'regex tester, regular expression tester, online regex debugger, javascript regex, developer tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/regex-tester' },
  openGraph: {
    title: 'Regex Tester & Live Match Highlighter | Shiraj Ahmed',
    description: 'Debug and highlight JavaScript regular expressions live with presets and flags.',
    url: 'https://shirajahmed.com/tools/regex-tester',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'Regex Tester Tool' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Regex Tester & Live Match Highlighter',
    description: 'Test regex patterns live with flags and preset expressions.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Regex Tester & Live Match Highlighter',
  url: 'https://shirajahmed.com/tools/regex-tester',
  description: 'Client-side regular expression tester with live match highlighting and presets.',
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
