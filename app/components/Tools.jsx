"use client";
import { useEffect, useState } from "react";
import { MdClose } from "react-icons/md";
import Link from "next/link";

const Tools = ({ setShowTools }) => {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setShowTools(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setShowTools]);
  const allTools = [
    // Utility Tools
    { name: "Calculator", icon: "🧮", url: "/tools/calculator", category: "Utility", description: "Advanced calculator with multiple functions" },
    { name: "Password Generator", icon: "🔐", url: "/tools/password-generator", category: "Utility", description: "Generate secure passwords" },
    { name: "QR Generator", icon: "📱", url: "/tools/qr-generator", category: "Utility", description: "Create QR codes for text and URLs" },
    { name: "Color Generator", icon: "🎨", url: "/tools/color-generator", category: "Utility", description: "Generate and explore color palettes" },
    { name: "Username Checker", icon: "👤", url: "/tools/can-i-use-this-username", category: "Utility", description: "Check username availability" },
    { name: "Get Your Info", icon: "ℹ️", url: "/tools/get-your-info", category: "Utility", description: "View your system information" },
    { name: "Download Tools", icon: "⬇️", url: "/tools/download-tools", category: "Utility", description: "Download utilities and tools" },
    
    // Text & Content Tools
    { name: "Text Diff Checker", icon: "🔍", url: "/tools/text-diff", category: "Text", description: "Compare two text blocks" },
    { name: "Word Counter", icon: "📊", url: "/tools/word-counter", category: "Text", description: "Count words, characters & more" },
    { name: "Lorem Generator", icon: "📝", url: "/tools/lorem-generator", category: "Text", description: "Generate placeholder text" },
    { name: "Markdown Converter", icon: "📄", url: "/tools/markdown-converter", category: "Text", description: "Convert Markdown to HTML" },
    { name: "Case Converter", icon: "🔤", url: "/tools/case-converter", category: "Text", description: "Convert text between cases" },
    
    // Code Tools
    { name: "Invoice Generator", icon: "🧾", url: "/tools/invoice-generator", category: "Utility", description: "GST/tax invoices & PDF print" },
    { name: "Pomodoro Timer", icon: "🍅", url: "/tools/pomodoro-timer", category: "Utility", description: "Focus timer with chime" },
    { name: "World Clock Planner", icon: "🌍", url: "/tools/world-clock", category: "Utility", description: "Remote timezone overlap" },
    { name: "Image Compressor", icon: "🖼️", url: "/tools/image-compressor", category: "Utility", description: "Local WebP/JPG compression" },
    { name: "Freelance Rate Calc", icon: "💼", url: "/tools/freelance-rate-calculator", category: "Utility", description: "Hourly & daily pricing" },
    { name: "EMI Calculator", icon: "🏦", url: "/tools/emi-calculator", category: "Utility", description: "Loan EMI & interest split" },
    { name: "Unit Converter", icon: "📏", url: "/tools/unit-converter", category: "Utility", description: "Length, weight, temp, data" },
    { name: "Habit Tracker", icon: "✅", url: "/tools/habit-tracker", category: "Utility", description: "Offline daily checklist" },
    { name: "Agenda Planner", icon: "📅", url: "/tools/agenda-planner", category: "Utility", description: "Timed meeting blocks" },
    { name: "Decision Wheel", icon: "🎡", url: "/tools/decision-wheel", category: "Utility", description: "Spin random picker wheel" },
    { name: "Code Snippet Image", icon: "📸", url: "/tools/code-snippet-image", category: "Utility", description: "Carbon-style PNG exporter" },
    { name: "Glassmorphism Studio", icon: "🪟", url: "/tools/glassmorphism-generator", category: "Utility", description: "Frosted-glass CSS builder" },
    { name: "Flexbox & Grid Lab", icon: "📐", url: "/tools/flexbox-grid-playground", category: "Code", description: "Interactive layout builder" },
    { name: "README Badge Builder", icon: "📘", url: "/tools/readme-builder", category: "Text", description: "GitHub README.md generator" },
    { name: "Commit & PR Builder", icon: "🧾", url: "/tools/commit-pr-builder", category: "Text", description: "Conventional commits & PRs" },
    { name: "Code Typing Test", icon: "⌨️", url: "/tools/code-typing-test", category: "Utility", description: "Coding WPM & accuracy test" },
    { name: "ASCII Banner Gen", icon: "🧱", url: "/tools/ascii-banner-generator", category: "Text", description: "CLI & README box banners" },
    { name: "JSON Schema Validator", icon: "📐", url: "/tools/json-schema-validator", category: "Code", description: "Generate & validate schemas" },
    { name: "SQL Formatter", icon: "🗄️", url: "/tools/sql-formatter", category: "Code", description: "Format & minify SQL queries" },
    { name: "GraphQL Formatter", icon: "◈", url: "/tools/graphql-formatter", category: "Code", description: "Format GraphQL & variables" },
    { name: "robots.txt & Sitemap", icon: "🤖", url: "/tools/robots-sitemap-generator", category: "Utility", description: "Generate SEO crawl files" },
    { name: "AI Prompt Builder", icon: "🧠", url: "/tools/ai-system-prompt-builder", category: "Code", description: "Structured LLM prompts" },
    { name: "AI Token Estimator", icon: "🤖", url: "/tools/prompt-token-estimator", category: "Code", description: "Estimate LLM tokens & cost" },
    { name: "RAG Chunk Visualizer", icon: "🧩", url: "/tools/rag-chunk-visualizer", category: "Code", description: "Visualize overlapping chunks" },
    { name: "JSON Path Playground", icon: "🧭", url: "/tools/json-path-playground", category: "Code", description: "Query nested JSON paths" },
    { name: "CSP Header Generator", icon: "🛡️", url: "/tools/csp-generator", category: "Code", description: "Next.js/Nginx/Vercel CSP" },
    { name: ".env Converter", icon: "🔐", url: "/tools/env-converter", category: "Utility", description: "JSON, YAML & mask secrets" },
    { name: "SVG to JSX", icon: "🎯", url: "/tools/svg-to-jsx", category: "Code", description: "Optimize SVG & React JSX" },
    { name: "Shopify Schema Builder", icon: "🛍️", url: "/tools/shopify-schema-generator", category: "Code", description: "OS 2.0 {% schema %} JSON" },
    { name: "JSON Formatter & TS", icon: "🧱", url: "/tools/code-tools/json-formatter", category: "Code", description: "Validate, sort & generate TS types" },
    { name: "JWT Decoder", icon: "🔑", url: "/tools/jwt-decoder", category: "Code", description: "Decode JWT claims locally" },
    { name: "Regex Tester", icon: "🧪", url: "/tools/regex-tester", category: "Code", description: "Live regex match highlighter" },
    { name: "Encoder / Hash Tool", icon: "🔄", url: "/tools/encoder-decoder", category: "Code", description: "Base64, URL & SHA-256/512" },
    { name: "Cron Parser", icon: "⏱️", url: "/tools/cron-parser", category: "Code", description: "Preview next 5 cron runs" },
    { name: "UUID / ID Generator", icon: "🆔", url: "/tools/id-generator", category: "Utility", description: "Bulk UUID v4 & Nanoid IDs" },
    { name: "URL Parser", icon: "🔗", url: "/tools/url-parser", category: "Code", description: "Inspect & edit query params" },
    { name: "Timestamp Converter", icon: "🕰️", url: "/tools/timestamp-converter", category: "Utility", description: "Unix epoch ↔ ISO/local dates" },
    { name: "cURL → Fetch / Axios", icon: "⚡", url: "/tools/curl-to-fetch", category: "Code", description: "Convert cURL to JS code" },
    { name: "JSON ↔ CSV", icon: "📊", url: "/tools/json-to-csv", category: "Code", description: "Convert JSON & CSV files" },
    { name: "CSS Shadow & Gradient", icon: "🎨", url: "/tools/css-generator", category: "Utility", description: "Visual CSS shadow/gradient" },
    { name: "HTTP Status Codes", icon: "📡", url: "/tools/http-status-codes", category: "Code", description: "1xx–5xx REST API lookup" },
    { name: "Meta & OG Previewer", icon: "🏷️", url: "/tools/meta-tag-generator", category: "Utility", description: "SERP & Next.js SEO generator" },
    { name: "CSS Minifier", icon: "🎨", url: "/tools/code-tools/css-minifier", category: "Code", description: "Minify & beautify CSS" },
    { name: "HTML Formatter", icon: "📄", url: "/tools/code-tools/html-formatter", category: "Code", description: "Format & minify HTML" },
    { name: "JS Formatter", icon: "⚡", url: "/tools/code-tools/js-formatter", category: "Code", description: "Format & minify JavaScript" },
    { name: "Syntax Highlighter", icon: "🌈", url: "/tools/code-tools/syntax-highlighter", category: "Code", description: "Highlight code syntax" },
  ];

  const categories = ["All", "Utility", "Text", "Code"];
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTools = allTools.filter((tool) => {
    const matchesCategory =
      selectedCategory === "All" || tool.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      tool.name.toLowerCase().includes(q) ||
      tool.description.toLowerCase().includes(q) ||
      tool.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      {/* Background Overlay */}
      <div
        onClick={() => setShowTools(false)}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
      ></div>

      {/* Modal Content */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Developer Tools"
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[95vw] max-w-6xl h-[88vh] flex flex-col bg-white/95 dark:bg-[#131318]/95 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700/80 overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200 dark:border-gray-800">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Developer Tools
              </h2>
              <Link
                href="/tools"
                onClick={() => setShowTools(false)}
                className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#7c3aed]/15 text-[#7c3aed] dark:text-[#a78bfa] hover:bg-[#7c3aed]/25 transition-colors"
              >
                Full Directory →
              </Link>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {allTools.length} fast, client-side utilities for developers &amp; engineers
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowTools(false)}
            aria-label="Close tools modal"
            className="p-2.5 bg-gray-100 dark:bg-gray-800 hover:bg-[#7c3aed] text-gray-600 dark:text-gray-300 hover:text-white rounded-full transition-colors border border-gray-200 dark:border-gray-700"
          >
            <MdClose size={20} />
          </button>
        </div>

        {/* Category Filter & Search */}
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all border ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-[#7c3aed] to-indigo-600 text-white border-transparent shadow-sm"
                    : "bg-gray-100 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-[#7c3aed]/50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tools..."
            aria-label="Search tools"
            className="w-full sm:w-64 px-3.5 py-1.5 text-sm rounded-xl bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7c3aed]"
          />
        </div>

        {/* Tools Grid */}
        <div className="p-6 flex-1 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredTools.map((tool, index) => (
              <div key={index}>
                <Link href={tool.url} prefetch={false} onClick={() => setShowTools(false)}>
                  <div className="group bg-gray-50/80 dark:bg-gray-800/50 p-5 rounded-xl border border-gray-200 dark:border-gray-700/80 hover:border-[#7c3aed] transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 cursor-pointer h-full flex flex-col justify-between">
                    <div>
                      {/* Icon & Category */}
                      <div className="flex items-center justify-between mb-3">
                        <div className="text-3xl group-hover:scale-110 transition-transform">
                          {tool.icon}
                        </div>
                        <span className="text-xs font-medium px-2.5 py-0.5 bg-[#7c3aed]/15 text-[#7c3aed] dark:text-[#a78bfa] rounded-full">
                          {tool.category}
                        </span>
                      </div>

                      {/* Tool Info */}
                      <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1.5 group-hover:text-[#7c3aed] dark:group-hover:text-[#a78bfa] transition-colors">
                        {tool.name}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                        {tool.description}
                      </p>
                    </div>

                    {/* Hover Effect */}
                    <div className="mt-4 flex items-center text-[#7c3aed] dark:text-[#a78bfa] text-xs font-semibold opacity-80 group-hover:opacity-100 transition-opacity">
                      <span>Open Tool</span>
                      <svg
                        className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredTools.length === 0 && (
            <div className="text-center py-12">
              <div className="text-5xl mb-3">🔍</div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                No tools found
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Try a different search term or category
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Tools;
