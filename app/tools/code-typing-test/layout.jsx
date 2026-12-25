export const metadata = {
  title: 'Developer Code Typing Test - WPM & Accuracy',
  description:
    'Test your coding typing speed and accuracy with real JavaScript, TypeScript, and SQL snippets. Live WPM, accuracy %, and error tracking.',
  keywords: 'code typing test, developer typing speed, programming wpm test, javascript typing game, developer tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/code-typing-test' },
  openGraph: {
    title: 'Developer Code Typing Test | Shiraj Ahmed',
    description: 'Interactive coding typing speed test using real JS, TS, and SQL snippets.',
    url: 'https://shirajahmed.com/tools/code-typing-test',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'Code Typing Test' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Developer Code Typing Test',
    description: 'Measure your coding WPM and accuracy with real JS/TS/SQL snippets.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Developer Code Typing Test',
  url: 'https://shirajahmed.com/tools/code-typing-test',
  description: 'Typing speed and accuracy trainer using real programming code snippets.',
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
