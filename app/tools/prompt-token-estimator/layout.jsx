export const metadata = {
  title: 'AI Prompt Token & Cost Estimator - Free LLM Tool',
  description:
    'Estimate LLM prompt tokens, word/character counts, and input/output API costs across configurable model pricing tiers 100% client-side.',
  keywords: 'token counter, llm cost calculator, prompt token estimator, ai developer tools, openai gemini claude cost',
  alternates: { canonical: 'https://shirajahmed.com/tools/prompt-token-estimator' },
  openGraph: {
    title: 'AI Prompt Token & Cost Estimator | Shiraj Ahmed',
    description: 'Estimate prompt tokens and compare LLM API costs locally in your browser.',
    url: 'https://shirajahmed.com/tools/prompt-token-estimator',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'AI Prompt Token Estimator' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Prompt Token & Cost Estimator',
    description: 'Count LLM tokens and estimate prompt/completion API costs.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'AI Prompt Token & Cost Estimator',
  url: 'https://shirajahmed.com/tools/prompt-token-estimator',
  description: 'Client-side LLM prompt token estimator and API cost calculator.',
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
