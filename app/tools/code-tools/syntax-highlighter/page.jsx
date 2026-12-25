'use client';
import { useMemo, useState } from 'react';
import ToolPageWrapper from '../../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_TEXTAREA_CLASS,
  TOOL_PANEL_CLASS,
  ToolTabs,
  ToolButton,
  ToolActionBar,
  CopyButton,
  downloadTextFile,
} from '../../../components/ToolUI';

const KEYWORDS = {
  javascript: ['function', 'const', 'let', 'var', 'if', 'else', 'for', 'while', 'return', 'class', 'import', 'export', 'async', 'await', 'try', 'catch', 'new', 'true', 'false', 'null'],
  typescript: ['interface', 'type', 'enum', 'implements', 'extends', 'function', 'const', 'let', 'return', 'export', 'import', 'async', 'await', 'string', 'number', 'boolean', 'unknown', 'void'],
  html: ['html', 'head', 'body', 'div', 'span', 'section', 'header', 'footer', 'main', 'button', 'input', 'form', 'script', 'style', 'img', 'a'],
  css: ['display', 'flex', 'grid', 'color', 'background', 'margin', 'padding', 'border', 'border-radius', 'width', 'height', 'position', 'font-size', 'gap'],
  json: ['true', 'false', 'null'],
  sql: ['SELECT', 'FROM', 'WHERE', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'JOIN', 'LEFT', 'INNER', 'ON', 'GROUP', 'BY', 'ORDER', 'LIMIT', 'AS', 'AND', 'OR'],
  python: ['def', 'class', 'import', 'from', 'return', 'if', 'elif', 'else', 'for', 'while', 'in', 'with', 'as', 'try', 'except', 'True', 'False', 'None', 'lambda'],
};

const THEMES = {
  violet: { label: 'Violet Dark', bg: '#0f0f17', text: '#e5e7eb', kw: '#a78bfa', str: '#34d399', num: '#fbbf24', com: '#6b7280', lineNo: '#4b5563' },
  monokai: { label: 'Monokai', bg: '#1e1f1c', text: '#f8f8f2', kw: '#f92672', str: '#e6db74', num: '#ae81ff', com: '#75715e', lineNo: '#5c5f52' },
  light: { label: 'GitHub Light', bg: '#f8fafc', text: '#24292f', kw: '#7c3aed', str: '#0550ae', num: '#cf222e', com: '#6e7781', lineNo: '#94a3b8' },
};

const SAMPLES = {
  javascript: `// Fetch user profile safely\nasync function getUser(id) {\n  const res = await fetch(\`/api/users/\${id}\`);\n  if (!res.ok) return null;\n  return res.json();\n}`,
  typescript: `interface User {\n  id: number;\n  name: string;\n  active: boolean;\n}\nconst format = (u: User): string => u.name;`,
  sql: `SELECT id, name, email\nFROM users\nWHERE active = true\nORDER BY created_at DESC\nLIMIT 10;`,
  python: `def greet(name):\n    # Return greeting message\n    return f"Hello, {name}!"\n\nprint(greet("Shiraj"))`,
};

const escapeHtml = (str) =>
  str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

export default function SyntaxHighlighter() {
  const [input, setInput] = useState(SAMPLES.javascript);
  const [language, setLanguage] = useState('javascript');
  const [theme, setTheme] = useState('violet');
  const [showLines, setShowLines] = useState(true);

  const output = useMemo(() => {
    if (!input) return '';
    const t = THEMES[theme];
    const kwList = KEYWORDS[language] || [];
    const kwSet = new Set(kwList.map((k) => (language === 'sql' ? k.toUpperCase() : k)));

    const highlighted = escapeHtml(input)
      .replace(/(\/\/.*$|#.*$)/gm, `<span style="color:${t.com};font-style:italic">$1</span>`)
      .replace(/(\/\*[\s\S]*?\*\/)/g, `<span style="color:${t.com};font-style:italic">$1</span>`)
      .replace(/(&quot;|&#39;|`)((?:(?!\1).)*?)(\1)/g, `<span style="color:${t.str}">$1$2$3</span>`)
      .replace(/\b(\d+(?:\.\d+)?)\b/g, `<span style="color:${t.num}">$1</span>`)
      .replace(/\b([A-Za-z_][A-Za-z0-9_-]*)\b/g, (word) => {
        const key = language === 'sql' ? word.toUpperCase() : word;
        return kwSet.has(key)
          ? `<span style="color:${t.kw};font-weight:600">${word}</span>`
          : word;
      });

    const lines = highlighted.split('\n');
    const body = showLines
      ? lines
          .map(
            (line, i) =>
              `<div style="display:flex;gap:14px"><span style="color:${t.lineNo};user-select:none;min-width:24px;text-align:right">${i + 1}</span><span>${line || ' '}</span></div>`
          )
          .join('')
      : highlighted;

    return `<pre style="background:${t.bg};color:${t.text};padding:16px;border-radius:12px;overflow:auto;font-family:monospace;font-size:13px;line-height:1.6;margin:0">${body}</pre>`;
  }, [input, language, theme, showLines]);

  const langTabs = Object.keys(KEYWORDS).map((id) => ({
    id,
    label: id.toUpperCase(),
  }));

  return (
    <ToolPageWrapper
      title="🌈 Code Syntax Highlighter"
      description="Multi-language HTML-safe syntax highlighter with themes, line numbers, and export"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ToolTabs
            items={langTabs}
            active={language}
            onChange={(lang) => {
              setLanguage(lang);
              if (SAMPLES[lang]) setInput(SAMPLES[lang]);
            }}
          />
          <div className="flex items-center gap-2.5">
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              aria-label="Theme"
              className="h-9 px-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-xs font-medium text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-[#7c3aed] focus:outline-none"
            >
              {Object.entries(THEMES).map(([id, cfg]) => (
                <option key={id} value={id}>{cfg.label}</option>
              ))}
            </select>
            <label className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600 dark:text-gray-300 cursor-pointer">
              <input
                type="checkbox"
                checked={showLines}
                onChange={(e) => setShowLines(e.target.checked)}
                className="accent-[#7c3aed]"
              />
              Lines
            </label>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Input Code</label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className={`${TOOL_TEXTAREA_CLASS} h-72`}
              placeholder="Paste your code here..."
              spellCheck={false}
            />
          </div>
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Highlighted Preview</label>
            <div
              className="h-72 overflow-auto rounded-xl border border-gray-200 dark:border-gray-700"
              dangerouslySetInnerHTML={{ __html: output || '<div style="padding:16px;color:#9ca3af">Highlighted code will appear here...</div>' }}
            />
          </div>
        </div>

        <ToolActionBar>
          <CopyButton text={output} label="Copy HTML Snippet" />
          <ToolButton
            variant="secondary"
            onClick={() => downloadTextFile(output, `highlighted-${language}.html`, 'text/html;charset=utf-8')}
            disabled={!output}
          >
            Download .html
          </ToolButton>
          <ToolButton
            variant="secondary"
            onClick={() => setInput('')}
            disabled={!input}
          >
            Clear
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
