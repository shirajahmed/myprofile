export const metadata = {
  title: "Code Tools - Online Code Formatters, Minifiers & Highlighters",
  description: "A collection of online code tools for developers, including CSS minifier, HTML formatter, JavaScript beautifier, and syntax highlighter. Streamline your coding workflow.",
  keywords: "code tools, online code formatter, CSS minifier, HTML formatter, JavaScript beautifier, syntax highlighter, web development utilities",
};

import Link from 'next/link';

const codeTools = [
  {
    title: 'JSON Formatter, Validator & TS Generator',
    description: 'Prettify, minify, validate, sort keys, and convert JSON to TypeScript interfaces',
    href: '/tools/code-tools/json-formatter',
    icon: '🧱'
  },
  {
    title: 'CSS Minifier & Beautifier',
    description: 'Brace-aware CSS formatter and minifier with @media nesting and byte savings',
    href: '/tools/code-tools/css-minifier',
    icon: '🎨'
  },
  {
    title: 'HTML Formatter & Minifier',
    description: 'Format HTML with void-tag handling, sandboxed live preview, and export',
    href: '/tools/code-tools/html-formatter',
    icon: '📄'
  },
  {
    title: 'JavaScript Formatter & Minifier',
    description: 'String- and comment-safe JS formatter/minifier with bracket checks',
    href: '/tools/code-tools/js-formatter',
    icon: '⚡'
  },
  {
    title: 'Code Syntax Highlighter',
    description: 'Multi-language syntax highlighting with themes, line numbers, and export',
    href: '/tools/code-tools/syntax-highlighter',
    icon: '🌈'
  }
];

export default function CodeToolsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-4">
        <Link
          href="/tools"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-[#7c3aed] dark:hover:text-[#a78bfa] transition-colors"
        >
          ← All Developer Tools
        </Link>
      </div>

      <div className="bg-white/85 dark:bg-[#131318]/85 backdrop-blur-md rounded-2xl shadow-lg border border-gray-200/80 dark:border-gray-700/80 p-6 sm:p-8">
        <div className="mb-6">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#7c3aed]/15 text-[#7c3aed] dark:text-[#a78bfa] mb-2">
            Code Utilities
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
            🔧 Code Tools
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm">
            Code formatting, minification, and syntax highlighting utilities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {codeTools.map((tool, index) => (
            <Link
              key={index}
              href={tool.href}
              prefetch={false}
              className="flex items-start gap-4 p-5 bg-gray-50/80 dark:bg-gray-800/50 border border-gray-200/80 dark:border-gray-700/80 hover:border-[#7c3aed]/60 rounded-xl hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
            >
              <div className="text-3xl">{tool.icon}</div>
              <div>
                <h2 className="font-semibold text-gray-900 dark:text-white group-hover:text-[#7c3aed] dark:group-hover:text-[#a78bfa] transition-colors">
                  {tool.title}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 leading-relaxed">
                  {tool.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
