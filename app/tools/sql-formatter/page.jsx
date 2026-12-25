'use client';
import { useState } from 'react';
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

const SAMPLE_SQL = `select u.id, u.name, o.total from users u left join orders o on u.id = o.user_id where u.active = true and o.total > 100 group by u.id, u.name, o.total order by o.total desc limit 25;`;

const CLAUSE_KEYWORDS = [
  'LEFT OUTER JOIN',
  'RIGHT OUTER JOIN',
  'FULL OUTER JOIN',
  'LEFT JOIN',
  'RIGHT JOIN',
  'INNER JOIN',
  'CROSS JOIN',
  'GROUP BY',
  'ORDER BY',
  'INSERT INTO',
  'DELETE FROM',
  'SELECT',
  'FROM',
  'WHERE',
  'HAVING',
  'LIMIT',
  'OFFSET',
  'UNION ALL',
  'UNION',
  'VALUES',
  'UPDATE',
  'SET',
  'WITH',
  'AND',
  'OR',
];

function formatSql(sql, keywordCase = 'upper') {
  let out = sql.replace(/\s+/g, ' ').trim();
  for (const kw of CLAUSE_KEYWORDS) {
    const regex = new RegExp(`\\b${kw.replace(/\s+/g, '\\s+')}\\b`, 'gi');
    const cased = keywordCase === 'upper' ? kw.toUpperCase() : kw.toLowerCase();
    if (kw === 'AND' || kw === 'OR') {
      out = out.replace(regex, `\n  ${cased}`);
    } else {
      out = out.replace(regex, `\n${cased}`);
    }
  }
  return out
    .replace(/,\s*/g, ',\n  ')
    .replace(/^\n+/, '')
    .trim();
}

function minifySql(sql) {
  return sql
    .replace(/--.*$/gm, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export default function SqlFormatterPage() {
  const [input, setInput] = useState(SAMPLE_SQL);
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState('format');
  const [kwCase, setKwCase] = useState('upper');

  const run = () => {
    if (!input.trim()) return;
    setOutput(mode === 'minify' ? minifySql(input) : formatSql(input, kwCase));
  };

  return (
    <ToolPageWrapper
      title="🗄️ SQL Query Formatter & Minifier"
      description="Beautify or minify SQL queries with automatic clause breaks, keyword casing, and .sql export"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ToolTabs
            items={[
              { id: 'format', label: 'Beautify' },
              { id: 'minify', label: 'Minify' },
            ]}
            active={mode}
            onChange={setMode}
          />
          <div className="flex items-center gap-2">
            <select
              value={kwCase}
              onChange={(e) => setKwCase(e.target.value)}
              aria-label="Keyword casing"
              className="h-9 px-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-xs font-medium text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-[#7c3aed] focus:outline-none"
            >
              <option value="upper">UPPERCASE Keywords</option>
              <option value="lower">lowercase keywords</option>
            </select>
            <ToolButton size="sm" variant="secondary" onClick={() => setInput(SAMPLE_SQL)}>
              Load Sample
            </ToolButton>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Input SQL</label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className={`${TOOL_TEXTAREA_CLASS} h-72`}
              placeholder="Paste SQL query here..."
              spellCheck={false}
            />
          </div>
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Output SQL</label>
            <textarea value={output} readOnly className={`${TOOL_TEXTAREA_CLASS} h-72`} spellCheck={false} />
          </div>
        </div>

        <ToolActionBar>
          <ToolButton onClick={run} disabled={!input.trim()}>
            {mode === 'minify' ? 'Minify SQL' : 'Format SQL'}
          </ToolButton>
          <CopyButton text={output} label="Copy SQL" />
          <ToolButton
            variant="secondary"
            onClick={() => downloadTextFile(output, 'query.sql', 'application/sql')}
            disabled={!output}
          >
            Download .sql
          </ToolButton>
          <ToolButton variant="secondary" onClick={() => { setInput(''); setOutput(''); }} disabled={!input && !output}>
            Clear
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
