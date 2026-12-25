'use client';
import { useMemo, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_TEXTAREA_CLASS,
  TOOL_PANEL_CLASS,
  ToolButton,
  ToolActionBar,
  CopyButton,
} from '../../components/ToolUI';

const splitWords = (text) =>
  text
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[_./-]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

const convertSingle = (text) => {
  const words = splitWords(text);
  const cap = (w) => (w ? w[0].toUpperCase() + w.slice(1).toLowerCase() : '');
  return {
    lowercase: text.toLowerCase(),
    uppercase: text.toUpperCase(),
    titlecase: words.map(cap).join(' '),
    sentencecase: text ? text[0].toUpperCase() + text.slice(1).toLowerCase() : '',
    camelcase: words.map((w, i) => (i === 0 ? w.toLowerCase() : cap(w))).join(''),
    pascalcase: words.map(cap).join(''),
    snakecase: words.map((w) => w.toLowerCase()).join('_'),
    kebabcase: words.map((w) => w.toLowerCase()).join('-'),
    constantcase: words.map((w) => w.toUpperCase()).join('_'),
    dotcase: words.map((w) => w.toLowerCase()).join('.'),
    pathcase: words.map((w) => w.toLowerCase()).join('/'),
    headercase: words.map(cap).join('-'),
    slugify: text
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-'),
    swapcase: [...text]
      .map((c) => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()))
      .join(''),
    reverse: [...text].reverse().join(''),
  };
};

const CASE_TYPES = [
  { key: 'lowercase', label: 'lowercase' },
  { key: 'uppercase', label: 'UPPERCASE' },
  { key: 'titlecase', label: 'Title Case' },
  { key: 'sentencecase', label: 'Sentence case' },
  { key: 'camelcase', label: 'camelCase' },
  { key: 'pascalcase', label: 'PascalCase' },
  { key: 'snakecase', label: 'snake_case' },
  { key: 'kebabcase', label: 'kebab-case' },
  { key: 'constantcase', label: 'CONSTANT_CASE' },
  { key: 'dotcase', label: 'dot.case' },
  { key: 'pathcase', label: 'path/case' },
  { key: 'headercase', label: 'Header-Case' },
  { key: 'slugify', label: 'SEO Slug (url-safe)' },
  { key: 'swapcase', label: 'sWAP cASE' },
  { key: 'reverse', label: 'esreveR' },
];

export default function CaseConverter() {
  const [input, setInput] = useState('Hello World Example Text');
  const [batchMode, setBatchMode] = useState(false);

  const results = useMemo(() => {
    if (!batchMode) return convertSingle(input);
    const lines = input.split('\n').map(convertSingle);
    const merged = {};
    for (const { key } of CASE_TYPES) {
      merged[key] = lines.map((l) => l[key]).join('\n');
    }
    return merged;
  }, [input, batchMode]);

  return (
    <ToolPageWrapper
      title="🔤 Case Converter"
      description="15 case & SEO slug conversions with multi-line batch mode"
    >
      <div className="space-y-5">
        <div className={TOOL_PANEL_CLASS}>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Input Text
            </label>
            <label className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600 dark:text-gray-300 cursor-pointer">
              <input
                type="checkbox"
                checked={batchMode}
                onChange={(e) => setBatchMode(e.target.checked)}
                className="accent-[#7c3aed]"
              />
              Batch mode (per line)
            </label>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className={`${TOOL_TEXTAREA_CLASS} h-24 font-sans`}
            placeholder="Enter text or multiple lines..."
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {CASE_TYPES.map(({ key, label }) => (
            <div key={key} className={TOOL_PANEL_CLASS}>
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-semibold text-gray-800 dark:text-gray-200">{label}</span>
                <CopyButton text={results[key]} size="sm" />
              </div>
              <div className="bg-white dark:bg-gray-900/70 border border-gray-200/80 dark:border-gray-700/80 p-2.5 rounded-xl font-mono text-xs text-gray-800 dark:text-gray-200 break-all whitespace-pre-wrap max-h-24 overflow-y-auto">
                {results[key]}
              </div>
            </div>
          ))}
        </div>

        <ToolActionBar rightContent={`${input.length} chars`}>
          <ToolButton variant="secondary" onClick={() => setInput('')} disabled={!input}>
            Clear Input
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
