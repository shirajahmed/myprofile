export default function robots() {
  const disallowed = ['/api/', '/admin/', '/_next/', '/private/', '/trest', '/test'];
  const aiCrawlers = [
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Claude-Web',
    'anthropic-ai',
    'PerplexityBot',
    'Google-Extended',
    'Applebot-Extended',
    'cohere-ai',
    'Meta-ExternalAgent',
  ];

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/llms.txt', '/llms-full.txt'],
        disallow: disallowed,
      },
      {
        userAgent: 'Googlebot',
        allow: ['/', '/llms.txt', '/llms-full.txt'],
        disallow: ['/api/', '/admin/', '/trest', '/test'],
      },
      {
        userAgent: 'Bingbot',
        allow: ['/', '/llms.txt', '/llms-full.txt'],
        disallow: ['/api/', '/admin/', '/trest', '/test'],
      },
      ...aiCrawlers.map((bot) => ({
        userAgent: bot,
        allow: ['/', '/llms.txt', '/llms-full.txt'],
        disallow: disallowed,
      })),
    ],
    sitemap: 'https://shirajahmed.com/sitemap.xml',
    host: 'https://shirajahmed.com',
  };
}
