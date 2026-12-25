'use client';
import { CodeFormatterTool } from '../../../components/ToolUI';

const SAMPLE_CSS = `.card { display: flex; flex-direction: column; gap: 1rem; padding: 1.5rem; border-radius: 12px; background: #131318; color: #fafafa; } .card:hover { border-color: #7c3aed; } @media (max-width: 768px) { .card { padding: 1rem; } }`;

const minifyCSS = (css) =>
  css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,>~+])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim();

const beautifyCSS = (css, indentStr = '  ') => {
  let clean = css.replace(/\/\*[\s\S]*?\*\//g, (m) => `\n${m}\n`).replace(/\s+/g, ' ').trim();
  let result = '';
  let depth = 0;
  let inString = null;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (inString) {
      result += ch;
      if (ch === inString && clean[i - 1] !== '\\') inString = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      inString = ch;
      result += ch;
      continue;
    }
    if (ch === '{') {
      depth++;
      result = result.trimEnd() + ' {\n' + indentStr.repeat(depth);
    } else if (ch === '}') {
      depth = Math.max(0, depth - 1);
      result = result.trimEnd() + '\n' + indentStr.repeat(depth) + '}\n' + (depth === 0 ? '\n' : indentStr.repeat(depth));
    } else if (ch === ';') {
      result += ';\n' + indentStr.repeat(depth);
    } else {
      result += ch;
    }
  }

  return result
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/g, ''))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
};

export default function CSSMinifier() {
  return (
    <CodeFormatterTool
      title="🎨 CSS Minifier & Beautifier"
      description="Brace-aware CSS formatter and minifier with @media nesting, byte savings, and export"
      languageLabel="CSS"
      fileExtension="css"
      mimeType="text/css;charset=utf-8"
      defaultMode="beautify"
      sampleCode={SAMPLE_CSS}
      modes={[
        { id: 'beautify', label: 'Beautify', actionLabel: 'Beautify CSS' },
        { id: 'minify', label: 'Minify', actionLabel: 'Minify CSS' },
      ]}
      onProcess={(input, mode, indentStr) =>
        mode === 'minify' ? minifyCSS(input) : beautifyCSS(input, indentStr)
      }
      placeholder="Paste your CSS code here..."
    />
  );
}
