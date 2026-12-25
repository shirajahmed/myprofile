export const metadata = {
  title: 'Conventional Commit & PR Description Builder',
  description:
    'Generate clean Conventional Commit messages and structured Pull Request Markdown descriptions in seconds — 100% client-side.',
  keywords: 'conventional commit generator, pr description generator, git commit message builder, developer tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/commit-pr-builder' },
  openGraph: {
    title: 'Conventional Commit & PR Builder | Shiraj Ahmed',
    description: 'Build clean Conventional Commits and Pull Request templates effortlessly.',
    url: 'https://shirajahmed.com/tools/commit-pr-builder',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'Commit and PR Builder' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Conventional Commit & PR Builder',
    description: 'Generate Conventional Commit strings and PR Markdown descriptions.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Conventional Commit & PR Description Builder',
  url: 'https://shirajahmed.com/tools/commit-pr-builder',
  description: 'Client-side Conventional Commit and GitHub PR template builder.',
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
