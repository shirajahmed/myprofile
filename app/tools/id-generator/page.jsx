'use client';
import { useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_INPUT_CLASS,
  TOOL_PANEL_CLASS,
  ToolTabs,
  ToolButton,
  ToolActionBar,
  CopyButton,
  downloadTextFile,
} from '../../components/ToolUI';

const URL_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-';

function randomNanoid(size = 21) {
  const bytes = new Uint8Array(size);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => URL_ALPHABET[b % URL_ALPHABET.length]).join('');
}

export default function IdGeneratorPage() {
  const [type, setType] = useState('uuid');
  const [count, setCount] = useState(5);
  const [length, setLength] = useState(21);
  const [prefix, setPrefix] = useState('');
  const [uppercase, setUppercase] = useState(false);
  const [noHyphens, setNoHyphens] = useState(false);
  const [ids, setIds] = useState([]);

  const generate = () => {
    const safeCount = Math.min(100, Math.max(1, count));
    const list = Array.from({ length: safeCount }, () => {
      let id = type === 'uuid' ? crypto.randomUUID() : randomNanoid(Math.min(64, Math.max(6, length)));
      if (type === 'uuid' && noHyphens) id = id.replace(/-/g, '');
      if (uppercase) id = id.toUpperCase();
      return prefix ? `${prefix}${id}` : id;
    });
    setIds(list);
  };

  return (
    <ToolPageWrapper
      title="🆔 UUID & Random ID Generator"
      description="Generate bulk cryptographically secure UUID v4 and URL-safe Nanoid-style identifiers"
    >
      <div className="space-y-5">
        <div className={`${TOOL_PANEL_CLASS} space-y-4`}>
          <ToolTabs
            items={[
              { id: 'uuid', label: 'UUID v4' },
              { id: 'nanoid', label: 'URL-Safe ID (Nanoid)' },
            ]}
            active={type}
            onChange={setType}
          />

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className={TOOL_LABEL_CLASS}>Quantity (1–100)</label>
              <input
                type="number"
                min="1"
                max="100"
                value={count}
                onChange={(e) => setCount(Math.min(100, Math.max(1, parseInt(e.target.value, 10) || 1)))}
                className={TOOL_INPUT_CLASS}
              />
            </div>
            <div>
              <label className={TOOL_LABEL_CLASS}>Prefix (optional)</label>
              <input
                value={prefix}
                onChange={(e) => setPrefix(e.target.value)}
                placeholder="e.g. usr_"
                className={`${TOOL_INPUT_CLASS} font-mono`}
              />
            </div>
            {type === 'nanoid' ? (
              <div>
                <label className={TOOL_LABEL_CLASS}>ID Length (6–64)</label>
                <input
                  type="number"
                  min="6"
                  max="64"
                  value={length}
                  onChange={(e) => setLength(Math.min(64, Math.max(6, parseInt(e.target.value, 10) || 21)))}
                  className={TOOL_INPUT_CLASS}
                />
              </div>
            ) : (
              <div className="flex flex-col justify-end gap-1.5 pb-1 text-xs font-medium text-gray-700 dark:text-gray-300">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={uppercase} onChange={(e) => setUppercase(e.target.checked)} className="accent-[#7c3aed]" />
                  Uppercase
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={noHyphens} onChange={(e) => setNoHyphens(e.target.checked)} className="accent-[#7c3aed]" />
                  Remove hyphens
                </label>
              </div>
            )}
          </div>
        </div>

        {ids.length > 0 && (
          <div className={`${TOOL_PANEL_CLASS} space-y-2 max-h-80 overflow-y-auto`}>
            {ids.map((id, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-2 px-3.5 py-2 bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 rounded-xl"
              >
                <code className="font-mono text-xs sm:text-sm text-gray-900 dark:text-white break-all">{id}</code>
                <CopyButton text={id} size="sm" />
              </div>
            ))}
          </div>
        )}

        <ToolActionBar rightContent={ids.length > 0 ? `${ids.length} generated` : null}>
          <ToolButton onClick={generate}>Generate IDs</ToolButton>
          <CopyButton text={ids.join('\n')} label="Copy All" />
          <ToolButton
            variant="secondary"
            onClick={() => downloadTextFile(ids.join('\n'), `ids-${type}.txt`)}
            disabled={ids.length === 0}
          >
            Download .txt
          </ToolButton>
          <ToolButton variant="secondary" onClick={() => setIds([])} disabled={ids.length === 0}>
            Clear
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
