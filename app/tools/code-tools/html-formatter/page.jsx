'use client';
import { CodeFormatterTool } from '../../../components/ToolUI';

const SAMPLE_HTML = `<div class="card"><img src="https://via.placeholder.com/120" alt="Demo" /><div class="body"><h2>Hello World</h2><p>Production-grade <strong>HTML formatter</strong> with void tag awareness.</p><br><button>Click Me</button></div></div>`;

const VOID_TAGS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
  'link', 'meta', 'param', 'source', 'track', 'wbr',
]);

const formatHTML = (html, indentStr = '  ') => {
  const tokens = html.replace(/>\s+</g, '><').match(/(<!--[\s\S]*?-->|<[^>]+>|[^<]+)/g) || [];
  let indent = 0;
  const lines = [];

  for (const raw of tokens) {
    const token = raw.trim();
    if (!token) continue;

    if (token.startsWith('<!--')) {
      lines.push(indentStr.repeat(indent) + token);
      continue;
    }

    if (token.startsWith('</')) {
      indent = Math.max(0, indent - 1);
      lines.push(indentStr.repeat(indent) + token);
      continue;
    }

    if (token.startsWith('<')) {
      const match = token.match(/^<\s*([a-zA-Z0-9-]+)/);
      const tag = match ? match[1].toLowerCase() : '';
      const isSelfClosing = token.endsWith('/>') || VOID_TAGS.has(tag) || token.startsWith('<!');
      lines.push(indentStr.repeat(indent) + token);
      if (!isSelfClosing) indent++;
      continue;
    }

    lines.push(indentStr.repeat(indent) + token);
  }

  return lines.join('\n');
};

const minifyHTML = (html) =>
  html
    .replace(/<!--(?!\[if)[\s\S]*?-->/g, '')
    .replace(/\s+/g, ' ')
    .replace(/>\s+</g, '><')
    .trim();

export default function HTMLFormatter() {
  return (
    <CodeFormatterTool
      title="📄 HTML Formatter & Minifier"
      description="Format or minify HTML with void-tag handling, sandboxed live preview, and file export"
      languageLabel="HTML"
      fileExtension="html"
      mimeType="text/html;charset=utf-8"
      defaultMode="format"
      sampleCode={SAMPLE_HTML}
      enablePreview
      modes={[
        { id: 'format', label: 'Format', actionLabel: 'Format HTML' },
        { id: 'minify', label: 'Minify', actionLabel: 'Minify HTML' },
      ]}
      onProcess={(input, mode, indentStr) =>
        mode === 'format' ? formatHTML(input, indentStr) : minifyHTML(input)
      }
      placeholder="Paste your HTML code here..."
    />
  );
}
