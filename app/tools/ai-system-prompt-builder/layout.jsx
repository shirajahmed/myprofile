export const metadata = {
  title: 'AI System Prompt & Structured Output Builder',
  description:
    'Compose structured LLM system prompts with role, context, constraints, output format, and token estimate — export as text or API JSON.',
  keywords: 'ai system prompt builder, prompt engineering tool, llm structured output, json prompt generator',
  alternates: { canonical: 'https://shirajahmed.com/tools/ai-system-prompt-builder' },
  openGraph: {
    title: 'AI System Prompt Builder | Shiraj Ahmed',
    description: 'Design production-ready LLM system prompts with structured JSON output contracts.',
    url: 'https://shirajahmed.com/tools/ai-system-prompt-builder',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'AI System Prompt Builder' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI System Prompt Builder',
    description: 'Build structured system prompts and export as Markdown or API payload JSON.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'AI System Prompt Builder',
  url: 'https://shirajahmed.com/tools/ai-system-prompt-builder',
  description: 'Structured LLM system prompt composer with token estimate and API JSON export.',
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
