'use client';
import { useMemo, useState } from 'react';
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

const SAMPLE_GQL = `query GetProducts($first: Int!, $query: String) { products(first: $first, query: $query) { edges { node { id title handle priceRange { minVariantPrice { amount currencyCode } } } } } }`;

function formatGql(src, indentStr = '  ') {
  const clean = src.replace(/#.*$/gm, '').replace(/\s+/g, ' ').trim();
  let out = '';
  let depth = 0;
  let inString = false;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (ch === '"' && clean[i - 1] !== '\\') {
      inString = !inString;
      out += ch;
      continue;
    }
    if (inString) {
      out += ch;
      continue;
    }
    if (ch === '{') {
      depth++;
      out = out.trimEnd() + ' {\n' + indentStr.repeat(depth);
    } else if (ch === '}') {
      depth = Math.max(0, depth - 1);
      out = out.trimEnd() + '\n' + indentStr.repeat(depth) + '}\n' + indentStr.repeat(depth);
    } else if (ch === ' ') {
      if (!out.endsWith('\n' + indentStr.repeat(depth)) && !out.endsWith(' ')) {
        out += ' ';
      }
    } else {
      out += ch;
    }
  }
  return out
    .split('\n')
    .map((l) => l.trimEnd())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function minifyGql(src) {
  return src.replace(/#.*$/gm, '').replace(/\s+/g, ' ').replace(/\s*([{}(),:])\s*/g, '$1').trim();
}

export default function GraphqlFormatterPage() {
  const [input, setInput] = useState(SAMPLE_GQL);
  const [mode, setMode] = useState('format');

  const output = useMemo(() => {
    if (!input.trim()) return '';
    return mode === 'minify' ? minifyGql(input) : formatGql(input);
  }, [input, mode]);

  const variables = useMemo(() => {
    const found = Array.from(new Set((input.match(/\$[a-zA-Z_][a-zA-Z0-9_]*/g) || [])));
    return found;
  }, [input]);

  return (
    <ToolPageWrapper
      title="◈ GraphQL Query Formatter & Minifier"
      description="Format or minify GraphQL queries (great for Shopify Storefront APIs) and inspect $variables"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ToolTabs
            items={[
              { id: 'format', label: 'Format' },
              { id: 'minify', label: 'Minify' },
            ]}
            active={mode}
            onChange={setMode}
          />
          <ToolButton size="sm" variant="secondary" onClick={() => setInput(SAMPLE_GQL)}>
            Load Sample
          </ToolButton>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Input GraphQL</label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className={`${TOOL_TEXTAREA_CLASS} h-72`}
              spellCheck={false}
            />
          </div>
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Output GraphQL</label>
            <textarea value={output} readOnly className={`${TOOL_TEXTAREA_CLASS} h-72`} spellCheck={false} />
          </div>
        </div>

        {variables.length > 0 && (
          <div className={`${TOOL_PANEL_CLASS} flex flex-wrap items-center gap-2`}>
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 mr-1">
              Detected Variables:
            </span>
            {variables.map((v) => (
              <span
                key={v}
                className="px-2.5 py-0.5 rounded-full bg-[#7c3aed]/15 text-[#7c3aed] dark:text-[#a78bfa] font-mono text-xs font-semibold"
              >
                {v}
              </span>
            ))}
          </div>
        )}

        <ToolActionBar>
          <CopyButton text={output} label="Copy GraphQL" />
          <ToolButton
            variant="secondary"
            onClick={() => downloadTextFile(output, 'query.graphql')}
            disabled={!output}
          >
            Download .graphql
          </ToolButton>
          <ToolButton variant="secondary" onClick={() => setInput('')} disabled={!input}>
            Clear
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
