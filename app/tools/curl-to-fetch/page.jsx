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

const SAMPLE_CURL = `curl -X POST "https://api.example.com/v1/users" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer TOKEN" \\
  -d '{"name":"Shiraj","role":"admin"}'`;

function tokenize(cmd) {
  const normalized = cmd.replace(/\\\r?\n/g, ' ').trim();
  const tokens = [];
  const regex = /"([^"\\]*(?:\\.[^"\\]*)*)"|'([^']*)'|(\S+)/g;
  let m;
  while ((m = regex.exec(normalized)) !== null) {
    tokens.push(m[1] ?? m[2] ?? m[3]);
  }
  return tokens;
}

function parseCurl(cmd) {
  const tokens = tokenize(cmd);
  let method = 'GET';
  let url = '';
  const headers = {};
  let body = null;
  let explicitMethod = false;

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t === 'curl') continue;
    if ((t === '-X' || t === '--request') && tokens[i + 1]) {
      method = tokens[++i].toUpperCase();
      explicitMethod = true;
    } else if ((t === '-H' || t === '--header') && tokens[i + 1]) {
      const h = tokens[++i];
      const idx = h.indexOf(':');
      if (idx > 0) {
        headers[h.slice(0, idx).trim()] = h.slice(idx + 1).trim();
      }
    } else if ((t === '-d' || t === '--data' || t === '--data-raw' || t === '--data-binary') && tokens[i + 1]) {
      body = tokens[++i];
      if (!explicitMethod) method = 'POST';
    } else if (/^https?:\/\//i.test(t)) {
      url = t;
    }
  }

  return { method, url, headers, body };
}

export default function CurlToFetchPage() {
  const [input, setInput] = useState(SAMPLE_CURL);
  const [target, setTarget] = useState('fetch');

  const output = useMemo(() => {
    if (!input.trim()) return '';
    const { method, url, headers, body } = parseCurl(input);
    if (!url) return '// Paste a valid cURL command containing an http(s) URL.';

    let parsedBody = body;
    if (body) {
      try {
        parsedBody = JSON.stringify(JSON.parse(body), null, 2);
      } catch {
        parsedBody = JSON.stringify(body);
      }
    }

    if (target === 'axios') {
      const cfg = [`  method: ${JSON.stringify(method)}`, `  url: ${JSON.stringify(url)}`];
      if (Object.keys(headers).length) cfg.push(`  headers: ${JSON.stringify(headers, null, 2).replace(/\n/g, '\n  ')}`);
      if (body) cfg.push(`  data: ${parsedBody.replace(/\n/g, '\n  ')}`);
      return `import axios from "axios";\n\nconst response = await axios({\n${cfg.join(',\n')}\n});\n\nconsole.log(response.data);`;
    }

    const opts = [`  method: ${JSON.stringify(method)}`];
    if (Object.keys(headers).length) opts.push(`  headers: ${JSON.stringify(headers, null, 2).replace(/\n/g, '\n  ')}`);
    if (body) opts.push(`  body: JSON.stringify(${parsedBody.replace(/\n/g, '\n  ')})`);
    return `const response = await fetch(${JSON.stringify(url)}, {\n${opts.join(',\n')}\n});\n\nconst data = await response.json();\nconsole.log(data);`;
  }, [input, target]);

  return (
    <ToolPageWrapper
      title="⚡ cURL → Fetch / Axios Converter"
      description="Convert cURL commands from DevTools or API docs into clean fetch() or Axios code"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ToolTabs
            items={[
              { id: 'fetch', label: 'JavaScript fetch()' },
              { id: 'axios', label: 'Axios' },
            ]}
            active={target}
            onChange={setTarget}
          />
          <ToolButton size="sm" variant="secondary" onClick={() => setInput(SAMPLE_CURL)}>
            Load Sample
          </ToolButton>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>cURL Command</label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className={`${TOOL_TEXTAREA_CLASS} h-72`}
              placeholder="Paste curl command here..."
              spellCheck={false}
            />
          </div>
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Generated Code</label>
            <textarea value={output} readOnly className={`${TOOL_TEXTAREA_CLASS} h-72`} spellCheck={false} />
          </div>
        </div>

        <ToolActionBar>
          <CopyButton text={output} label="Copy Code" />
          <ToolButton
            variant="secondary"
            onClick={() => downloadTextFile(output, `request.${target === 'axios' ? 'js' : 'js'}`)}
            disabled={!output}
          >
            Download .js
          </ToolButton>
          <ToolButton variant="secondary" onClick={() => setInput('')} disabled={!input}>
            Clear
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
