'use client';
import { useState } from 'react';
import ToolPageWrapper from '../../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_TEXTAREA_CLASS,
  TOOL_PANEL_CLASS,
  TOOL_ERROR_CLASS,
  ToolTabs,
  ToolButton,
  ToolActionBar,
  CopyButton,
  downloadTextFile,
} from '../../../components/ToolUI';

const SAMPLE_JSON = `{"user":{"id":101,"name":"Shiraj Ahmed","role":"Senior Dev","skills":["Next.js","Shopify","RAG"],"active":true},"meta":{"version":2}}`;

function sortKeys(val) {
  if (Array.isArray(val)) return val.map(sortKeys);
  if (val && typeof val === 'object') {
    return Object.keys(val)
      .sort()
      .reduce((acc, k) => {
        acc[k] = sortKeys(val[k]);
        return acc;
      }, {});
  }
  return val;
}

function jsonToTs(obj, rootName = 'RootObject') {
  const interfaces = [];
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1).replace(/[^a-zA-Z0-9]/g, '');

  function infer(val, name) {
    if (val === null) return 'null';
    if (Array.isArray(val)) {
      if (val.length === 0) return 'unknown[]';
      return `${infer(val[0], `${name}Item`)}[]`;
    }
    if (typeof val === 'object') {
      const iName = cap(name) || 'Item';
      const fields = Object.entries(val).map(([k, v]) => {
        const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(k) ? k : JSON.stringify(k);
        return `  ${safeKey}: ${infer(v, k)};`;
      });
      interfaces.push(`export interface ${iName} {\n${fields.join('\n')}\n}`);
      return iName;
    }
    return typeof val;
  }

  infer(obj, rootName);
  return interfaces.reverse().join('\n\n');
}

export default function JsonFormatterPage() {
  const [input, setInput] = useState(SAMPLE_JSON);
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState('format');
  const [error, setError] = useState('');

  const run = (targetMode = mode) => {
    setMode(targetMode);
    if (!input.trim()) return;
    try {
      const parsed = JSON.parse(input);
      setError('');
      if (targetMode === 'minify') setOutput(JSON.stringify(parsed));
      else if (targetMode === 'sort') setOutput(JSON.stringify(sortKeys(parsed), null, 2));
      else if (targetMode === 'ts') setOutput(jsonToTs(parsed, 'RootResponse'));
      else setOutput(JSON.stringify(parsed, null, 2));
    } catch (e) {
      setError(`Invalid JSON: ${e.message}`);
      setOutput('');
    }
  };

  return (
    <ToolPageWrapper
      title="🧱 JSON Formatter, Validator & TS Generator"
      description="Prettify, minify, validate, sort keys, and generate TypeScript interfaces client-side"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ToolTabs
            items={[
              { id: 'format', label: 'Prettify' },
              { id: 'minify', label: 'Minify' },
              { id: 'sort', label: 'Sort Keys' },
              { id: 'ts', label: '→ TypeScript' },
            ]}
            active={mode}
            onChange={(m) => run(m)}
          />
          <ToolButton size="sm" variant="secondary" onClick={() => setInput(SAMPLE_JSON)}>
            Load Sample
          </ToolButton>
        </div>

        {error && <div className={TOOL_ERROR_CLASS}>{error}</div>}

        <div className="grid md:grid-cols-2 gap-4">
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>JSON Input</label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className={`${TOOL_TEXTAREA_CLASS} h-72`}
              placeholder="Paste raw JSON here..."
              spellCheck={false}
            />
          </div>
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>
              {mode === 'ts' ? 'TypeScript Interfaces' : 'JSON Output'}
            </label>
            <textarea
              value={output}
              readOnly
              className={`${TOOL_TEXTAREA_CLASS} h-72`}
              placeholder="Click Run to process JSON..."
              spellCheck={false}
            />
          </div>
        </div>

        <ToolActionBar>
          <ToolButton onClick={() => run(mode)} disabled={!input.trim()}>
            {mode === 'ts' ? 'Generate Types' : mode === 'minify' ? 'Minify JSON' : mode === 'sort' ? 'Sort & Format' : 'Format JSON'}
          </ToolButton>
          <CopyButton text={output} label="Copy Output" />
          <ToolButton
            variant="secondary"
            onClick={() => downloadTextFile(output, mode === 'ts' ? 'types.ts' : 'data.json')}
            disabled={!output}
          >
            Download {mode === 'ts' ? '.ts' : '.json'}
          </ToolButton>
          <ToolButton variant="secondary" onClick={() => { setInput(''); setOutput(''); setError(''); }} disabled={!input && !output}>
            Clear
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
