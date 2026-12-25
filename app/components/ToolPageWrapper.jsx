"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getToolSeo } from "../utils/toolsSeoData";

export default function ToolPageWrapper({ children, title, description }) {
  const pathname = usePathname();
  const seo = getToolSeo(pathname, title, description);

  const faqSchema =
    seo.faqs && seo.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: seo.faqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a,
            },
          })),
        }
      : null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-4 flex items-center justify-between">
        <Link
          href="/tools"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-[#7c3aed] dark:hover:text-[#a78bfa] transition-colors"
        >
          ← All Developer Tools
        </Link>
        <span className="text-xs font-mono text-gray-400 dark:text-gray-500 hidden sm:inline">
          Client-side • Zero tracking
        </span>
      </div>

      <div className="bg-white/85 dark:bg-[#131318]/85 backdrop-blur-md rounded-2xl shadow-lg border border-gray-200/80 dark:border-gray-700/80 overflow-hidden animate-fadeIn">
        {(title || description) && (
          <div className="px-6 py-5 border-b border-gray-200/80 dark:border-gray-700/80 bg-gray-50/50 dark:bg-gray-900/30">
            {title && (
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
                {title}
              </h1>
            )}
            {description && (
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1 leading-relaxed">
                {description}
              </p>
            )}
          </div>
        )}
        <div className="p-6">{children}</div>
      </div>

      {/* Automatic How-To, FAQ, Blog Guide & Related Tools SEO section */}
      <section
        aria-label={`Guide and FAQ for ${seo.title}`}
        className="mt-8 grid gap-6 md:grid-cols-2"
      >
        <div className="bg-white/75 dark:bg-[#131318]/75 backdrop-blur-sm rounded-2xl border border-gray-200/80 dark:border-gray-700/80 p-6 card-hover-lift animate-fadeInUp animate-delay-1">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3 tracking-tight">
            How to Use {seo.title}
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
            {seo.summary}
          </p>
          <ol className="space-y-2.5 text-sm text-gray-700 dark:text-gray-300 list-decimal list-inside">
            {seo.howTo.map((step, index) => (
              <li key={index} className="leading-relaxed">
                {step}
              </li>
            ))}
          </ol>

          {seo.slug && (
            <div className="mt-5 pt-4 border-t border-gray-200/80 dark:border-gray-700/80 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                Want tips &amp; examples?
              </span>
              <Link
                href={`/blog/${seo.slug}`}
                prefetch={false}
                className="btn-shimmer inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-lg bg-gradient-to-r from-[#7c3aed] to-indigo-600 text-white shadow-sm hover:opacity-95 transition-opacity"
              >
                Read the Full Guide →
              </Link>
            </div>
          )}
        </div>

        <div className="bg-white/75 dark:bg-[#131318]/75 backdrop-blur-sm rounded-2xl border border-gray-200/80 dark:border-gray-700/80 p-6 card-hover-lift animate-fadeInUp animate-delay-2">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3 tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="space-y-2.5">
            {seo.faqs.map((faq, index) => (
              <details
                key={index}
                className="group rounded-xl border border-gray-200/80 dark:border-gray-700/80 bg-gray-50/60 dark:bg-gray-900/40 px-4 py-3"
              >
                <summary className="cursor-pointer list-none flex items-center justify-between gap-2 text-sm font-semibold text-gray-900 dark:text-gray-100">
                  <span>{faq.q}</span>
                  <span className="text-[#7c3aed] dark:text-[#a78bfa] transition-transform group-open:rotate-45 text-base leading-none">
                    +
                  </span>
                </summary>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {seo.relatedLinks && seo.relatedLinks.length > 0 && (
        <section
          aria-label="Related tools"
          className="mt-6 bg-white/75 dark:bg-[#131318]/75 backdrop-blur-sm rounded-2xl border border-gray-200/80 dark:border-gray-700/80 p-5 animate-fadeInUp animate-delay-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <h2 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
              Related Free Tools
            </h2>
            <Link
              href="/tools"
              prefetch={false}
              className="text-xs font-medium text-[#7c3aed] dark:text-[#a78bfa] hover:underline"
            >
              Browse all 58 tools →
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {seo.relatedLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                className="text-xs font-medium px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50/80 dark:bg-gray-900/50 text-gray-700 dark:text-gray-300 hover:border-[#7c3aed]/50 hover:text-[#7c3aed] dark:hover:text-[#a78bfa] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </section>
      )}

      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </div>
  );
}
