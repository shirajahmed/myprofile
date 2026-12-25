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

const SAMPLE_DATA = JSON.stringify(
  {
    data: {
      team: 'Platform',
      users: [
        { id: 1, name: 'Shiraj', role: 'Lead', email: 'shiraj@example.com' },
        { id: 2, name: 'Aisha', role: 'Designer', email: 'aisha@example.com' },
        { id: 3, name: 'Rohan', role: 'Backend', email: 'rohan@example.com' },
      ],
    },
  },
  null,
  2
);

function queryJson(root, rawPath) {
  const path = rawPath.trim().replace(/^\$\.?/, '');
  if (!path) return root;
  const tokens = path
    .replace(/\[(\*|\d+)\]/g, '.$1')
    .split('.')
    .filter(Boolean);

  let current = [root];
  for (const tok of tokens) {
    const next = [];
    for (const item of current) {
      if (item === null || item === undefined) continue;
      if (tok === '*' && Array.isArray(item)) {
        next.push(...item);
      } else if (tok === '*' && typeof item === 'object') {
        next.push(...Object.values(item));
      } else if (typeof item === 'object' && tok in item) {
        next.push(item[tok]);
      }
    }
    current = next;
  }
  return current.length === 1 && !path.includes('*') ? current[0] : current;
}

export default function JsonPathPlaygroundPage() {
  const [jsonText, setJsonText] = useState(SAMPLE_DATA);
  const [path, setPath] = useState('data.users[*].email');

  const res = useMemo(() => {
    try {
      const parsed = JSON.parse(jsonText);
      const out = queryJson(parsed, path);
      return { error: '', output: JSON.stringify(out, null, 2) };
    } catch (e) {
      return { error: `Invalid JSON: ${e.message}`, output: '' };
    }
  }, [jsonText, path]);

  return (
    <ToolPageWrapper
      title="🧭 JSON Path Query Playground"
      description="Query nested JSON objects & arrays using dot, index ([0]), and wildcard ([*]) paths"
    >
      <div className="space-y-5">
        <div className={`${TOOL_PANEL_CLASS} space-y-3`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Query Path</label>
            <div className="flex flex-wrap gap-1.5">
              {['data.users[*].email', 'data.users[0].name', 'data.team'].map((p) => (
                <ToolButton key={p} size="sm" variant="secondary" onClick={() => setPath(p)}>
                  {p}
                </ToolButton>
              ))}
            </div>
          </div>
          <input
            value={path}
            onChange={(e) => setPath(e.target.value)}
            className={`${TOOL_INPUT_CLASS} font-mono`}
            placeholder="e.g. data.users[*].name"
          />
        </div>

        {res.error && <div className={TOOL_ERROR_CLASS}>{res.error}</div>}

        <div className="grid md:grid-cols-2 gap-4">
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Source JSON</label>
            <textarea
              value={jsonText}
              onChange={(e) => setJsonText(e.target.value)}
              className={`${TOOL_TEXTAREA_CLASS} h-72`}
              spellCheck={false}
            />
          </div>
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Query Result</label>
            <textarea
              value={res.output}
              readOnly
              className={`${TOOL_TEXTAREA_CLASS} h-72`}
              spellCheck={false}
            />
          </div>
        </div>

        <ToolActionBar>
          <CopyButton text={res.output} label="Copy Result" />
          <ToolButton variant="secondary" onClick={() => setJsonText(SAMPLE_DATA)}>
            Load Sample
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
