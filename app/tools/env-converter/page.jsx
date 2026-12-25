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

const SAMPLE_ENV = `# App Config\nNEXT_PUBLIC_SITE_URL=https://shirajahmed.com\nDATABASE_URL=postgres://user:secret@localhost:5432/app\nGEMINI_API_KEY=AIzaSyExampleKey123456\nPORT=3000`;

function parseEnv(raw) {
  const entries = [];
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (key) entries.push({ key, value: val });
  }
  return entries;
}

export default function EnvConverterPage() {
  const [input, setInput] = useState(SAMPLE_ENV);
  const [format, setFormat] = useState('json');

  const entries = useMemo(() => parseEnv(input), [input]);

  const output = useMemo(() => {
    if (entries.length === 0) return '';
    if (format === 'json') {
      const obj = {};
      entries.forEach(({ key, value }) => { obj[key] = value; });
      return JSON.stringify(obj, null, 2);
    }
    if (format === 'yaml') {
      return `environment:\n${entries.map(({ key, value }) => `  ${key}: ${JSON.stringify(value)}`).join('\n')}`;
    }
    if (format === 'example') {
      return entries.map(({ key }) => `${key}=your_${key.toLowerCase()}_here`).join('\n');
    }
    return entries.map(({ key }) => `${key}=••••••••`).join('\n');
  }, [entries, format]);

  const ext = format === 'json' ? 'json' : format === 'yaml' ? 'yml' : 'env';

  return (
    <ToolPageWrapper
      title="🔐 .env Converter & Secret Redactor"
      description="Convert .env files into JSON, docker-compose YAML, .env.example, or masked snippets locally"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ToolTabs
            items={[
              { id: 'json', label: 'JSON' },
              { id: 'yaml', label: 'Docker YAML' },
              { id: 'masked', label: 'Mask Secrets' },
              { id: 'example', label: '.env.example' },
            ]}
            active={format}
            onChange={setFormat}
          />
          <ToolButton size="sm" variant="secondary" onClick={() => setInput(SAMPLE_ENV)}>
            Load Sample
          </ToolButton>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>.env Input (Stays in Browser)</label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className={`${TOOL_TEXTAREA_CLASS} h-72`}
              placeholder="KEY=VALUE"
              spellCheck={false}
            />
          </div>
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Converted Output ({entries.length} keys)</label>
            <textarea
              value={output}
              readOnly
              className={`${TOOL_TEXTAREA_CLASS} h-72`}
              spellCheck={false}
            />
          </div>
        </div>

        <ToolActionBar>
          <CopyButton text={output} label="Copy Output" />
          <ToolButton
            variant="secondary"
            onClick={() => downloadTextFile(output, format === 'example' ? '.env.example' : `env.${ext}`)}
            disabled={!output}
          >
            Download
          </ToolButton>
          <ToolButton variant="secondary" onClick={() => setInput('')} disabled={!input}>
            Clear
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
