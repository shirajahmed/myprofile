'use client';
import { useMemo, useRef, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_TEXTAREA_CLASS,
  TOOL_PANEL_CLASS,
  ToolTabs,
  ToolButton,
  ToolActionBar,
  CopyButton,
  downloadTextFile,
} from '../../components/ToolUI';

const SAMPLE_MD = `# Senior Dev Notes

This converter supports **bold**, *italic*, \`inline code\`, and [safe links](https://shirajahmed.com).

> Tip: Raw HTML tags are automatically escaped to prevent XSS.

- [x] GFM Task lists
- [ ] Export to .html or .md

\`\`\`js
const hello = (name) => \`Hello, \${name}!\`;
\`\`\`

| Tool | Status |
| --- | --- |
| Markdown | Ready |
| Diff | Ready |`;

const escapeHtml = (str) =>
  str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const sanitizeUrl = (url) => {
  const trimmed = url.trim();
  return /^(https?:\/\/|mailto:|\/|#)/i.test(trimmed) ? trimmed : '#';
};

const renderInline = (text) =>
  escapeHtml(text)
    .replace(/`([^`]+)`/g, '<code class="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-xs font-mono">$1</code>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/~~(.+?)~~/g, '<del>$1</del>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
      const safe = sanitizeUrl(href);
      return `<a href="${safe}" rel="noopener noreferrer" class="text-[#7c3aed] dark:text-[#a78bfa] underline">${label}</a>`;
    });

function markdownToHtml(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code blocks
    if (line.trim().startsWith('```')) {
      const lang = line.trim().slice(3).trim();
      const buf = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        buf.push(escapeHtml(lines[i]));
        i++;
      }
      out.push(
        `<pre class="bg-gray-950 text-gray-100 p-4 rounded-xl overflow-x-auto font-mono text-xs my-3"><code class="language-${escapeHtml(lang)}">${buf.join('\n')}</code></pre>`
      );
      i++;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(line.trim())) {
      out.push('<hr class="my-4 border-gray-200 dark:border-gray-700" />');
      i++;
      continue;
    }

    // Headings H1-H6
    const hMatch = line.match(/^(#{1,6})\s+(.*)$/);
    if (hMatch) {
      const lvl = hMatch[1].length;
      const sizes = ['text-2xl', 'text-xl', 'text-lg', 'text-base', 'text-sm', 'text-xs'];
      out.push(`<h${lvl} class="${sizes[lvl - 1]} font-bold mt-4 mb-2">${renderInline(hMatch[2])}</h${lvl}>`);
      i++;
      continue;
    }

    // Blockquote
    if (line.startsWith('>')) {
      out.push(
        `<blockquote class="border-l-4 border-[#7c3aed] pl-4 italic text-gray-600 dark:text-gray-300 my-2">${renderInline(line.replace(/^>\s?/, ''))}</blockquote>`
      );
      i++;
      continue;
    }

    // GFM Table
    if (line.includes('|') && i + 1 < lines.length && /^\s*\|?[\s:-]+\|[\s|:-]+\s*$/.test(lines[i + 1])) {
      const parseRow = (r) => r.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
      const headers = parseRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].includes('|') && lines[i].trim()) {
        rows.push(parseRow(lines[i]));
        i++;
      }
      out.push(
        `<div class="overflow-x-auto my-3"><table class="w-full text-sm border-collapse border border-gray-200 dark:border-gray-700"><thead><tr>${headers
          .map((h) => `<th class="border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 px-3 py-1.5 text-left font-semibold">${renderInline(h)}</th>`)
          .join('')}</tr></thead><tbody>${rows
          .map((row) => `<tr>${row.map((c) => `<td class="border border-gray-200 dark:border-gray-700 px-3 py-1.5">${renderInline(c)}</td>`).join('')}</tr>`)
          .join('')}</tbody></table></div>`
      );
      continue;
    }

    // Unordered / task list
    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        const raw = lines[i].replace(/^\s*[-*]\s+/, '');
        if (/^\[( |x|X)\]\s+/.test(raw)) {
          const checked = /^\[(x|X)\]/.test(raw);
          const content = raw.replace(/^\[( |x|X)\]\s+/, '');
          items.push(
            `<li class="flex items-center gap-2 list-none"><input type="checkbox" disabled ${checked ? 'checked' : ''} class="accent-[#7c3aed]" /><span>${renderInline(content)}</span></li>`
          );
        } else {
          items.push(`<li class="ml-5 list-disc">${renderInline(raw)}</li>`);
        }
        i++;
      }
      out.push(`<ul class="my-2 space-y-1">${items.join('')}</ul>`);
      continue;
    }

    if (!line.trim()) {
      i++;
      continue;
    }

    out.push(`<p class="mb-2 leading-relaxed">${renderInline(line)}</p>`);
    i++;
  }

  return out.join('\n');
}

export default function MarkdownConverter() {
  const [markdown, setMarkdown] = useState(SAMPLE_MD);
  const [view, setView] = useState('split');
  const textareaRef = useRef(null);

  const html = useMemo(() => markdownToHtml(markdown), [markdown]);
  const words = useMemo(
    () => (markdown.trim() ? markdown.trim().split(/\s+/).length : 0),
    [markdown]
  );

  const insertSnippet = (before, after = '') => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = markdown.slice(start, end) || 'text';
    const next = markdown.slice(0, start) + before + selected + after + markdown.slice(end);
    setMarkdown(next);
  };

  return (
    <ToolPageWrapper
      title="📝 Markdown Converter"
      description="XSS-safe GFM Markdown editor with tables, task lists, code blocks, toolbar, and export"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ToolTabs
            items={[
              { id: 'split', label: 'Split View' },
              { id: 'preview', label: 'Preview Only' },
              { id: 'html', label: 'HTML Source' },
            ]}
            active={view}
            onChange={setView}
          />
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: 'B', fn: () => insertSnippet('**', '**') },
              { label: 'I', fn: () => insertSnippet('*', '*') },
              { label: 'Code', fn: () => insertSnippet('`', '`') },
              { label: 'Link', fn: () => insertSnippet('[', '](https://example.com)') },
              { label: 'Quote', fn: () => insertSnippet('\n> ', '') },
              { label: 'Task', fn: () => insertSnippet('\n- [ ] ', '') },
            ].map((btn) => (
              <ToolButton key={btn.label} size="sm" variant="secondary" onClick={btn.fn}>
                {btn.label}
              </ToolButton>
            ))}
          </div>
        </div>

        <div className={`grid gap-4 ${view === 'split' ? 'md:grid-cols-2' : 'grid-cols-1'}`}>
          {view !== 'preview' && (
            <div className={TOOL_PANEL_CLASS}>
              <label className={TOOL_LABEL_CLASS}>Markdown Input</label>
              <textarea
                ref={textareaRef}
                value={markdown}
                onChange={(e) => setMarkdown(e.target.value)}
                className={`${TOOL_TEXTAREA_CLASS} h-80`}
                spellCheck={false}
              />
            </div>
          )}

          {view === 'html' ? (
            <div className={TOOL_PANEL_CLASS}>
              <label className={TOOL_LABEL_CLASS}>Generated HTML</label>
              <textarea value={html} readOnly className={`${TOOL_TEXTAREA_CLASS} h-80`} />
            </div>
          ) : (
            <div className={TOOL_PANEL_CLASS}>
              <label className={TOOL_LABEL_CLASS}>Live Preview</label>
              <div
                className="h-80 overflow-y-auto bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 p-4 rounded-xl text-gray-800 dark:text-gray-200 text-sm"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            </div>
          )}
        </div>

        <ToolActionBar rightContent={`${words} words • ${markdown.length} chars`}>
          <CopyButton text={html} label="Copy HTML" />
          <ToolButton
            variant="secondary"
            onClick={() => downloadTextFile(markdown, 'document.md', 'text/markdown;charset=utf-8')}
            disabled={!markdown}
          >
            Download .md
          </ToolButton>
          <ToolButton
            variant="secondary"
            onClick={() => downloadTextFile(html, 'document.html', 'text/html;charset=utf-8')}
            disabled={!html}
          >
            Download .html
          </ToolButton>
          <ToolButton variant="secondary" onClick={() => setMarkdown('')} disabled={!markdown}>
            Clear
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
