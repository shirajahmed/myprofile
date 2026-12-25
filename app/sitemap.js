import { blogPosts } from "./utils/blogData";

export default function sitemap() {
  const baseUrl = "https://shirajahmed.com";
  const currentDate = new Date();

  const mainPages = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/tools`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/chat`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const blogPostEntries = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const toolPages = [
    `${baseUrl}/tools/invoice-generator`,
    `${baseUrl}/tools/pomodoro-timer`,
    `${baseUrl}/tools/world-clock`,
    `${baseUrl}/tools/image-compressor`,
    `${baseUrl}/tools/freelance-rate-calculator`,
    `${baseUrl}/tools/emi-calculator`,
    `${baseUrl}/tools/unit-converter`,
    `${baseUrl}/tools/habit-tracker`,
    `${baseUrl}/tools/agenda-planner`,
    `${baseUrl}/tools/decision-wheel`,
    `${baseUrl}/tools/code-snippet-image`,
    `${baseUrl}/tools/glassmorphism-generator`,
    `${baseUrl}/tools/flexbox-grid-playground`,
    `${baseUrl}/tools/readme-builder`,
    `${baseUrl}/tools/commit-pr-builder`,
    `${baseUrl}/tools/code-typing-test`,
    `${baseUrl}/tools/ascii-banner-generator`,
    `${baseUrl}/tools/json-schema-validator`,
    `${baseUrl}/tools/sql-formatter`,
    `${baseUrl}/tools/graphql-formatter`,
    `${baseUrl}/tools/robots-sitemap-generator`,
    `${baseUrl}/tools/ai-system-prompt-builder`,
    `${baseUrl}/tools/prompt-token-estimator`,
    `${baseUrl}/tools/rag-chunk-visualizer`,
    `${baseUrl}/tools/json-path-playground`,
    `${baseUrl}/tools/csp-generator`,
    `${baseUrl}/tools/env-converter`,
    `${baseUrl}/tools/svg-to-jsx`,
    `${baseUrl}/tools/shopify-schema-generator`,
    `${baseUrl}/tools/url-parser`,
    `${baseUrl}/tools/timestamp-converter`,
    `${baseUrl}/tools/curl-to-fetch`,
    `${baseUrl}/tools/json-to-csv`,
    `${baseUrl}/tools/css-generator`,
    `${baseUrl}/tools/http-status-codes`,
    `${baseUrl}/tools/meta-tag-generator`,
    `${baseUrl}/tools/code-tools/json-formatter`,
    `${baseUrl}/tools/jwt-decoder`,
    `${baseUrl}/tools/regex-tester`,
    `${baseUrl}/tools/encoder-decoder`,
    `${baseUrl}/tools/cron-parser`,
    `${baseUrl}/tools/id-generator`,
    `${baseUrl}/tools/calculator`,
    `${baseUrl}/tools/password-generator`,
    `${baseUrl}/tools/qr-generator`,
    `${baseUrl}/tools/color-generator`,
    `${baseUrl}/tools/download-tools`,
    `${baseUrl}/tools/code-tools`,
    `${baseUrl}/tools/code-tools/css-minifier`,
    `${baseUrl}/tools/code-tools/html-formatter`,
    `${baseUrl}/tools/code-tools/js-formatter`,
    `${baseUrl}/tools/code-tools/syntax-highlighter`,
    `${baseUrl}/tools/text-diff`,
    `${baseUrl}/tools/word-counter`,
    `${baseUrl}/tools/lorem-generator`,
    `${baseUrl}/tools/markdown-converter`,
    `${baseUrl}/tools/case-converter`,
    `${baseUrl}/tools/can-i-use-this-username`,
    `${baseUrl}/tools/get-your-info`,
  ].map((url) => ({
    url,
    lastModified: currentDate,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...mainPages, ...blogPostEntries, ...toolPages];
}
