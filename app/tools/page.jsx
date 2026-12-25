"use client";
import { useMemo, useState } from "react";
import Link from "next/link";

const tools = [
  { href: "/tools/invoice-generator", icon: "🧾", title: "Invoice & Estimate (PDF)", category: "Utility", desc: "Freelance invoices with tax/GST, discounts & PDF print", featured: true },
  { href: "/tools/pomodoro-timer", icon: "🍅", title: "Pomodoro Focus Timer", category: "Utility", desc: "Deep-work timer with break presets & audio chime" },
  { href: "/tools/world-clock", icon: "🌍", title: "World Clock & Planner", category: "Utility", desc: "Compare global timezones & slide for meeting slots" },
  { href: "/tools/image-compressor", icon: "🖼️", title: "Image Compressor", category: "Utility", desc: "Private local WebP/JPEG/PNG compressor & resizer", featured: true },
  { href: "/tools/freelance-rate-calculator", icon: "💼", title: "Freelance Rate Calc", category: "Utility", desc: "Calculate ideal hourly/daily rate from target income" },
  { href: "/tools/emi-calculator", icon: "🏦", title: "EMI & Loan Calculator", category: "Utility", desc: "Monthly EMI & principal-vs-interest visual split" },
  { href: "/tools/unit-converter", icon: "📏", title: "Universal Unit Converter", category: "Utility", desc: "Convert length, weight, temp, speed & storage units" },
  { href: "/tools/habit-tracker", icon: "✅", title: "Habit & Task Tracker", category: "Utility", desc: "Offline daily checklist with priorities & JSON backup" },
  { href: "/tools/agenda-planner", icon: "📅", title: "Meeting Agenda Planner", category: "Utility", desc: "Auto-timed meeting blocks & Markdown export" },
  { href: "/tools/decision-wheel", icon: "🎡", title: "Decision Wheel Spinner", category: "Utility", desc: "Smooth random picker wheel for choices & giveaways", featured: true },
  { href: "/tools/code-snippet-image", icon: "📸", title: "Code Snippet Image", category: "Utility", desc: "Carbon-style code screenshots with 2× Retina PNG export", featured: true },
  { href: "/tools/glassmorphism-generator", icon: "🪟", title: "Glassmorphism Studio", category: "Utility", desc: "Tune frosted-glass blur/opacity & copy CSS" },
  { href: "/tools/flexbox-grid-playground", icon: "📐", title: "Flexbox & Grid Playground", category: "Code", desc: "Visual CSS Flex & Grid builder with copyable code" },
  { href: "/tools/readme-builder", icon: "📘", title: "README & Badge Builder", category: "Text", desc: "Build GitHub README.md with shields.io badges" },
  { href: "/tools/commit-pr-builder", icon: "🧾", title: "Commit & PR Builder", category: "Text", desc: "Generate Conventional Commits & PR Markdown templates" },
  { href: "/tools/code-typing-test", icon: "⌨️", title: "Code Typing Test", category: "Utility", desc: "Measure coding WPM & accuracy on JS/TS/SQL snippets", featured: true },
  { href: "/tools/ascii-banner-generator", icon: "🧱", title: "CLI / ASCII Banner Gen", category: "Text", desc: "Unicode box, double-line & comment banners for CLIs" },
  { href: "/tools/json-schema-validator", icon: "📐", title: "JSON Schema Validator", category: "Code", desc: "Infer Draft-07 schema & validate payloads with errors", featured: true },
  { href: "/tools/sql-formatter", icon: "🗄️", title: "SQL Formatter & Minifier", category: "Code", desc: "Beautify/minify SQL queries with clause indentation" },
  { href: "/tools/graphql-formatter", icon: "◈", title: "GraphQL Formatter", category: "Code", desc: "Format/minify GraphQL queries & extract $variables" },
  { href: "/tools/robots-sitemap-generator", icon: "🤖", title: "robots.txt & Sitemap Gen", category: "Utility", desc: "Generate robots.txt, Next.js robots.js & sitemap.xml" },
  { href: "/tools/ai-system-prompt-builder", icon: "🧠", title: "AI System Prompt Builder", category: "Code", desc: "Compose structured LLM prompts & export API JSON", featured: true },
  { href: "/tools/prompt-token-estimator", icon: "🤖", title: "AI Token & Cost Estimator", category: "Code", desc: "Estimate LLM tokens & API costs across model tiers", featured: true },
  { href: "/tools/rag-chunk-visualizer", icon: "🧩", title: "RAG Chunk Visualizer", category: "Code", desc: "Split documents & inspect overlapping chunks for RAG", featured: true },
  { href: "/tools/json-path-playground", icon: "🧭", title: "JSON Path Playground", category: "Code", desc: "Query nested JSON with dot, index & [*] wildcards" },
  { href: "/tools/csp-generator", icon: "🛡️", title: "CSP & Security Headers", category: "Code", desc: "Build CSP/HSTS headers for Next.js, Nginx & Vercel" },
  { href: "/tools/env-converter", icon: "🔐", title: ".env Converter & Redactor", category: "Utility", desc: "Convert .env to JSON/YAML or mask secrets safely" },
  { href: "/tools/svg-to-jsx", icon: "🎯", title: "SVG Optimizer & JSX", category: "Code", desc: "Strip SVG clutter & convert attributes to React JSX" },
  { href: "/tools/shopify-schema-generator", icon: "🛍️", title: "Shopify Schema Builder", category: "Code", desc: "Build OS 2.0 {% schema %} JSON & Liquid tags", featured: true },
  { href: "/tools/code-tools/json-formatter", icon: "🧱", title: "JSON Formatter & TS Gen", category: "Code", desc: "Format, validate, sort keys & generate TypeScript interfaces" },
  { href: "/tools/url-parser", icon: "🔗", title: "URL & Query Parser", category: "Code", desc: "Deconstruct URLs, edit query params live & export JSON" },
  { href: "/tools/timestamp-converter", icon: "🕰️", title: "Timestamp Converter", category: "Utility", desc: "Live epoch clock & Unix (s/ms) ↔ ISO/UTC/local dates" },
  { href: "/tools/curl-to-fetch", icon: "⚡", title: "cURL → Fetch / Axios", category: "Code", desc: "Convert cURL commands into clean fetch() or Axios code" },
  { href: "/tools/json-to-csv", icon: "📊", title: "JSON ↔ CSV Converter", category: "Code", desc: "Convert JSON arrays to CSV spreadsheets or back to JSON" },
  { href: "/tools/css-generator", icon: "🎨", title: "CSS Shadow & Gradient", category: "Utility", desc: "Visual box-shadow & linear gradient builder with copy CSS" },
  { href: "/tools/http-status-codes", icon: "📡", title: "HTTP Status Codes", category: "Code", desc: "Searchable 1xx–5xx cheat sheet for REST API engineers" },
  { href: "/tools/meta-tag-generator", icon: "🏷️", title: "Meta & OG Previewer", category: "Utility", desc: "Preview SERP/social cards & generate HTML/Next.js SEO" },
  { href: "/tools/jwt-decoder", icon: "🔑", title: "JWT Decoder", category: "Code", desc: "Decode JWT header, payload & expiry locally in browser", featured: true },
  { href: "/tools/regex-tester", icon: "🧪", title: "Regex Tester", category: "Code", desc: "Live match highlighting, flags & common regex presets", featured: true },
  { href: "/tools/encoder-decoder", icon: "🔄", title: "Encoder / Hash Tool", category: "Code", desc: "Base64, URL, HTML entities & SHA-256/512 hashing" },
  { href: "/tools/cron-parser", icon: "⏱️", title: "Cron Parser", category: "Code", desc: "Inspect 5-field cron schedules & next 5 run times" },
  { href: "/tools/id-generator", icon: "🆔", title: "UUID & ID Generator", category: "Utility", desc: "Bulk CSPRNG UUID v4 & URL-safe Nanoid generator" },
  { href: "/tools/code-tools", icon: "🔧", title: "Code Tools Suite", category: "Code", desc: "CSS/HTML/JS/JSON formatters & syntax highlighter" },
  { href: "/tools/code-tools/css-minifier", icon: "🎨", title: "CSS Minifier", category: "Code", desc: "Brace-aware CSS beautifier & minifier with byte savings" },
  { href: "/tools/code-tools/html-formatter", icon: "📄", title: "HTML Formatter", category: "Code", desc: "Format HTML with void-tag handling & sandboxed preview" },
  { href: "/tools/code-tools/js-formatter", icon: "⚡", title: "JS Formatter", category: "Code", desc: "String-safe JS formatter/minifier with bracket checks" },
  { href: "/tools/code-tools/syntax-highlighter", icon: "🌈", title: "Syntax Highlighter", category: "Code", desc: "Multi-language highlighter with themes & line numbers" },
  { href: "/tools/text-diff", icon: "🔍", title: "Text Diff Checker", category: "Text", desc: "LCS diff engine with unified & side-by-side patch view" },
  { href: "/tools/markdown-converter", icon: "✍️", title: "Markdown Converter", category: "Text", desc: "XSS-safe GFM editor with tables, tasks & export" },
  { href: "/tools/word-counter", icon: "📝", title: "Word Counter", category: "Text", desc: "Keyword density, speaking time & SEO/social limit bars" },
  { href: "/tools/case-converter", icon: "🔤", title: "Case Converter", category: "Text", desc: "15 cases, SEO slugify & multi-line batch mode" },
  { href: "/tools/lorem-generator", icon: "📃", title: "Lorem Generator", category: "Text", desc: "Placeholder copy in Plain, HTML, Markdown & JSON" },
  { href: "/tools/password-generator", icon: "🔐", title: "Password Generator", category: "Utility", desc: "CSPRNG passwords, passphrases, bulk & entropy stats" },
  { href: "/tools/qr-generator", icon: "📱", title: "QR Generator", category: "Utility", desc: "PNG/SVG QR codes for URLs, WiFi, vCard & UPI" },
  { href: "/tools/color-generator", icon: "🎨", title: "Color & WCAG Palette", category: "Utility", desc: "Color harmonies, WCAG contrast & Tailwind/CSS export" },
  { href: "/tools/calculator", icon: "🧮", title: "Calculators", category: "Utility", desc: "Dev (PX/REM, ratio), health & finance with history" },
  { href: "/tools/can-i-use-this-username", icon: "👤", title: "Username Checker", category: "Utility", desc: "Handle availability check & variation suggestions" },
  { href: "/tools/get-your-info", icon: "💻", title: "System Diagnostics", category: "Utility", desc: "Live GPU, viewport, media query & network report" },
  { href: "/tools/download-tools", icon: "⬇️", title: "YouTube Thumbnails", category: "Utility", desc: "Instant HD YouTube thumbnail extractor & URL inspector" },
];

const categories = ["All", "Code", "Text", "Utility"];

export default function ToolsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return tools.filter((tool) => {
      const matchesCat = activeCategory === "All" || tool.category === activeCategory;
      const matchesQuery =
        !q ||
        tool.title.toLowerCase().includes(q) ||
        tool.desc.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="bg-white/85 dark:bg-[#131318]/85 backdrop-blur-md rounded-2xl shadow-lg border border-gray-200/80 dark:border-gray-700/80 p-6 sm:p-8">
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#7c3aed]/15 text-[#7c3aed] dark:text-[#a78bfa] mb-2">
              Senior Developer Workbench
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white tracking-tight">
              Developer <span className="text-[#7c3aed] dark:text-[#a78bfa]">Tools</span>
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2 text-sm sm:text-base max-w-2xl">
              {tools.length} fast, privacy-friendly web utilities for formatting code, comparing diffs, generating palettes, and everyday engineering tasks.
            </p>
          </div>
          <div className="text-xs font-mono text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800/80 px-3.5 py-2 rounded-xl border border-gray-200 dark:border-gray-700 w-fit">
            Showing {filteredTools.length} / {tools.length} tools
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="mb-8 p-4 rounded-xl bg-gray-50/80 dark:bg-gray-800/40 border border-gray-200/80 dark:border-gray-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all border ${
                  activeCategory === cat
                    ? "bg-gradient-to-r from-[#7c3aed] to-indigo-600 text-white border-transparent shadow-sm"
                    : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-[#7c3aed]/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tools (formatter, diff, QR, password)..."
            aria-label="Search developer tools"
            className="w-full sm:w-80 px-4 py-2 text-sm rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7c3aed]"
          />
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTools.map(({ href, icon, title, category, desc, featured }) => (
            <Link
              key={href}
              href={href}
              prefetch={false}
              className={`bg-white/90 dark:bg-gray-800/60 p-5 rounded-xl border transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 group flex flex-col justify-between ${
                featured
                  ? "border-[#7c3aed]/60 dark:border-[#7c3aed]/60 ring-1 ring-[#7c3aed]/20"
                  : "border-gray-200/80 dark:border-gray-700/80 hover:border-[#7c3aed]/50"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl">{icon}</span>
                  <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#7c3aed]/15 text-[#7c3aed] dark:text-[#a78bfa]">
                    {category}
                  </span>
                </div>
                <h2 className="font-semibold text-gray-900 dark:text-white group-hover:text-[#7c3aed] dark:group-hover:text-[#a78bfa] transition-colors text-base">
                  {title}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1.5 leading-relaxed">
                  {desc}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-700/60 flex items-center justify-between text-xs font-semibold text-[#7c3aed] dark:text-[#a78bfa]">
                <span>{featured ? "Featured Suite" : "Launch Tool"}</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </Link>
          ))}
        </div>

        {filteredTools.length === 0 && (
          <div className="text-center py-12">
            <div className="text-5xl mb-3">🔍</div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
              No matching tools found
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              Try clearing your search or selecting another category
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className="h-10 px-5 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#7c3aed] to-indigo-600 text-white text-sm font-semibold hover:from-indigo-600 hover:to-[#7c3aed] transition-all shadow-sm"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
