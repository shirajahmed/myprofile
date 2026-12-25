'use client';
import { useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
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
} from '../../components/ToolUI';

const SAMPLE_JSON = `[\n  { "id": 1, "name": "Shiraj", "role": "Senior Dev" },\n  { "id": 2, "name": "Aisha", "role": "Product Designer" }\n]`;
const SAMPLE_CSV = `id,name,role\n1,Shiraj,Senior Dev\n2,Aisha,Product Designer`;

const csvEscape = (v) => {
  const s = v === null || v === undefined ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

function parseCsvLine(line) {
  const res = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') inQuotes = false;
      else cur += ch;
    } else {
      if (ch === '"') inQuotes = true;
      else if (ch === ',') { res.push(cur); cur = ''; }
      else cur += ch;
    }
  }
  res.push(cur);
  return res;
}

export default function JsonToCsvPage() {
  const [mode, setMode] = useState('json2csv');
  const [input, setInput] = useState(SAMPLE_JSON);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const convert = () => {
    setError('');
    try {
      if (mode === 'json2csv') {
        const data = JSON.parse(input);
        const rows = Array.isArray(data) ? data : [data];
        if (rows.length === 0) {
          setOutput('');
          return;
        }
        const headers = Array.from(new Set(rows.flatMap((r) => (r && typeof r === 'object' ? Object.keys(r) : []))));
        const lines = [
          headers.map(csvEscape).join(','),
          ...rows.map((r) => headers.map((h) => csvEscape(r?.[h])).join(',')),
        ];
        setOutput(lines.join('\n'));
      } else {
        const lines = input.replace(/\r\n/g, '\n').split('\n').filter((l) => l.trim());
        if (lines.length < 2) throw new Error('Provide a header row and at least one data row.');
        const headers = parseCsvLine(lines[0]).map((h) => h.trim());
        const json = lines.slice(1).map((line) => {
          const vals = parseCsvLine(line);
          return headers.reduce((acc, h, i) => {
            acc[h] = vals[i] ?? '';
            return acc;
          }, {});
        });
        setOutput(JSON.stringify(json, null, 2));
      }
    } catch (e) {
      setError(`Conversion error: ${e.message}`);
      setOutput('');
    }
  };

  const ext = mode === 'json2csv' ? 'csv' : 'json';

  return (
    <ToolPageWrapper
      title="📊 JSON ↔ CSV Converter"
      description="Convert JSON arrays into CSV spreadsheets or parse CSV back into clean formatted JSON"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ToolTabs
            items={[
              { id: 'json2csv', label: 'JSON → CSV' },
              { id: 'csv2json', label: 'CSV → JSON' },
            ]}
            active={mode}
            onChange={(m) => {
              setMode(m);
              setInput(m === 'json2csv' ? SAMPLE_JSON : SAMPLE_CSV);
              setOutput('');
              setError('');
            }}
          />
        </div>

        {error && <div className={TOOL_ERROR_CLASS}>{error}</div>}

        <div className="grid md:grid-cols-2 gap-4">
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>
              {mode === 'json2csv' ? 'JSON Input' : 'CSV Input'}
            </label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className={`${TOOL_TEXTAREA_CLASS} h-64`}
              spellCheck={false}
            />
          </div>
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>
              {mode === 'json2csv' ? 'CSV Output' : 'JSON Output'}
            </label>
            <textarea value={output} readOnly className={`${TOOL_TEXTAREA_CLASS} h-64`} spellCheck={false} />
          </div>
        </div>

        <ToolActionBar>
          <ToolButton onClick={convert} disabled={!input.trim()}>
            Convert to {ext.toUpperCase()}
          </ToolButton>
          <CopyButton text={output} label="Copy Output" />
          <ToolButton
            variant="secondary"
            onClick={() => downloadTextFile(output, `converted.${ext}`, ext === 'csv' ? 'text/csv;charset=utf-8' : 'application/json')}
            disabled={!output}
          >
            Download .{ext}
          </ToolButton>
          <ToolButton variant="secondary" onClick={() => { setInput(''); setOutput(''); setError(''); }} disabled={!input && !output}>
            Clear
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
