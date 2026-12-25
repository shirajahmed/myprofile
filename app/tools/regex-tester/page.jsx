'use client';
import { useMemo, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_INPUT_CLASS,
  TOOL_TEXTAREA_CLASS,
  TOOL_PANEL_CLASS,
  TOOL_ERROR_CLASS,
  ToolButton,
  ToolActionBar,
  CopyButton,
} from '../../components/ToolUI';

const PRESETS = [
  { label: 'Email', pattern: '[\\w.-]+@[\\w.-]+\\.[a-zA-Z]{2,}', flags: 'g' },
  { label: 'URL', pattern: 'https?:\\/\\/[^\\s]+', flags: 'g' },
  { label: 'Hex Color', pattern: '#(?:[0-9a-fA-F]{3}){1,2}\\b', flags: 'g' },
  { label: 'Slug', pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$', flags: 'gm' },
];

export default function RegexTesterPage() {
  const [pattern, setPattern] = useState('[\\w.-]+@[\\w.-]+\\.[a-zA-Z]{2,}');
  const [flags, setFlags] = useState('g');
  const [testText, setTestText] = useState(
    'Contact shiraj@example.com or hello@shirajahmed.com for Next.js projects.\nBrand color: #7c3aed — https://shirajahmed.com'
  );

  const result = useMemo(() => {
    if (!pattern) return { error: '', matches: [], highlighted: null };
    try {
      const safeFlags = flags.includes('g') ? flags : `${flags}g`;
      const regex = new RegExp(pattern, safeFlags);
      const matches = [];
      let m;
      let guard = 0;
      while ((m = regex.exec(testText)) !== null && guard++ < 500) {
        matches.push({ value: m[0], index: m.index, groups: m.slice(1) });
        if (m[0].length === 0) regex.lastIndex++;
      }

      // Build safe React nodes (zero dangerouslySetInnerHTML)
      const nodes = [];
      let cursor = 0;
      matches.forEach((hit, idx) => {
        if (hit.index > cursor) nodes.push(testText.slice(cursor, hit.index));
        nodes.push(
          <mark
            key={idx}
            className="bg-[#7c3aed]/25 text-gray-900 dark:text-white rounded px-0.5 border-b-2 border-[#7c3aed]"
          >
            {hit.value}
          </mark>
        );
        cursor = hit.index + hit.value.length;
      });
      if (cursor < testText.length) nodes.push(testText.slice(cursor));

      return { error: '', matches, highlighted: nodes };
    } catch (e) {
      return { error: `Invalid Regex: ${e.message}`, matches: [], highlighted: null };
    }
  }, [pattern, flags, testText]);

  const toggleFlag = (f) => {
    setFlags((prev) => (prev.includes(f) ? prev.replace(f, '') : prev + f));
  };

  return (
    <ToolPageWrapper
      title="🧪 Regex Tester & Cheat Sheet"
      description="Test regular expressions live with safe match highlighting, flags, capture groups, and presets"
    >
      <div className="space-y-5">
        <div className={`${TOOL_PANEL_CLASS} space-y-3`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Expression</label>
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p) => (
                <ToolButton
                  key={p.label}
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    setPattern(p.pattern);
                    setFlags(p.flags);
                  }}
                >
                  {p.label}
                </ToolButton>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              className={`${TOOL_INPUT_CLASS} flex-1 font-mono`}
              placeholder="Enter regex pattern..."
            />
            <div className="flex gap-1.5">
              {['g', 'i', 'm', 's'].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => toggleFlag(f)}
                  className={`h-10 w-10 rounded-xl font-mono text-sm font-semibold border transition-all ${
                    flags.includes(f)
                      ? 'bg-[#7c3aed] text-white border-transparent'
                      : 'bg-white dark:bg-gray-900/70 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {result.error && <div className={TOOL_ERROR_CLASS}>{result.error}</div>}

        <div className="grid md:grid-cols-2 gap-4">
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Test String</label>
            <textarea
              value={testText}
              onChange={(e) => setTestText(e.target.value)}
              className={`${TOOL_TEXTAREA_CLASS} h-52`}
              spellCheck={false}
            />
          </div>
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Highlighted Matches ({result.matches.length})</label>
            <div className="h-52 overflow-auto p-3.5 rounded-xl bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 font-mono text-sm whitespace-pre-wrap break-words text-gray-800 dark:text-gray-200">
              {result.highlighted || testText}
            </div>
          </div>
        </div>

        <ToolActionBar rightContent={`${result.matches.length} match(es)`}>
          <CopyButton text={result.matches.map((m) => m.value).join('\n')} label="Copy Matches" />
          <ToolButton variant="secondary" onClick={() => setTestText('')} disabled={!testText}>
            Clear Text
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
