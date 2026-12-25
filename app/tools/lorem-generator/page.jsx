'use client';
import { useMemo, useState } from 'react';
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

const WORDS = [
  'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit',
  'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore',
  'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud',
  'exercitation', 'ullamco', 'laboris', 'nisi', 'aliquip', 'ex', 'ea', 'commodo',
  'consequat', 'duis', 'aute', 'irure', 'in', 'reprehenderit', 'voluptate',
  'velit', 'esse', 'cillum', 'fugiat', 'nulla', 'pariatur',
];

const CLASSIC_START = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.';
const rnd = (arr) => arr[Math.floor(Math.random() * arr.length)];
const makeSentence = () => {
  const w = Array.from({ length: Math.floor(Math.random() * 10) + 6 }, () => rnd(WORDS));
  w[0] = w[0][0].toUpperCase() + w[0].slice(1);
  return w.join(' ') + '.';
};
const makeParagraph = () =>
  Array.from({ length: Math.floor(Math.random() * 3) + 3 }, makeSentence).join(' ');

export default function LoremGenerator() {
  const [type, setType] = useState('paragraphs');
  const [format, setFormat] = useState('plain');
  const [count, setCount] = useState(3);
  const [startClassic, setStartClassic] = useState(true);
  const [items, setItems] = useState([]);

  const generate = () => {
    const safeCount = Math.min(100, Math.max(1, count));
    const list =
      type === 'words'
        ? [Array.from({ length: safeCount }, () => rnd(WORDS)).join(' ')]
        : type === 'sentences'
          ? Array.from({ length: safeCount }, makeSentence)
          : Array.from({ length: safeCount }, makeParagraph);

    if (startClassic && list.length > 0 && type !== 'words') {
      list[0] = type === 'sentences' ? CLASSIC_START : `${CLASSIC_START} ${list[0]}`;
    }
    setItems(list);
  };

  const generated = useMemo(() => {
    if (items.length === 0) return '';
    if (format === 'html') {
      return type === 'words'
        ? `<p>${items[0]}</p>`
        : items.map((p) => `<p>${p}</p>`).join('\n\n');
    }
    if (format === 'markdown') {
      return type === 'words' ? items[0] : items.map((p) => `> ${p}`).join('\n\n');
    }
    if (format === 'json') {
      return JSON.stringify(items, null, 2);
    }
    return items.join('\n\n');
  }, [items, format, type]);

  const ext = format === 'html' ? 'html' : format === 'markdown' ? 'md' : format === 'json' ? 'json' : 'txt';
  const wordCount = generated ? generated.trim().split(/\s+/).length : 0;

  return (
    <ToolPageWrapper
      title="📄 Lorem Ipsum Generator"
      description="Generate placeholder copy in Plain Text, HTML, Markdown, or JSON format"
    >
      <div className="space-y-5">
        <div className={`${TOOL_PANEL_CLASS} space-y-4`}>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className={TOOL_LABEL_CLASS}>Type</label>
              <select value={type} onChange={(e) => setType(e.target.value)} className={TOOL_INPUT_CLASS}>
                <option value="paragraphs">Paragraphs</option>
                <option value="sentences">Sentences</option>
                <option value="words">Words</option>
              </select>
            </div>
            <div>
              <label className={TOOL_LABEL_CLASS}>Count (1–100)</label>
              <input
                type="number"
                value={count}
                onChange={(e) => setCount(Math.min(100, Math.max(1, parseInt(e.target.value, 10) || 1)))}
                min="1"
                max="100"
                className={TOOL_INPUT_CLASS}
              />
            </div>
            <div className="flex items-end pb-2">
              <label className="inline-flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={startClassic}
                  onChange={(e) => setStartClassic(e.target.checked)}
                  className="accent-[#7c3aed]"
                />
                Start with &ldquo;Lorem ipsum...&rdquo;
              </label>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-200/80 dark:border-gray-700/80">
            <ToolTabs
              items={[
                { id: 'plain', label: 'Plain Text' },
                { id: 'html', label: 'HTML' },
                { id: 'markdown', label: 'Markdown' },
                { id: 'json', label: 'JSON' },
              ]}
              active={format}
              onChange={setFormat}
            />
            <div className="flex gap-2">
              <ToolButton size="sm" variant="secondary" onClick={() => { setType('sentences'); setCount(2); }}>
                Card Bio
              </ToolButton>
              <ToolButton size="sm" variant="secondary" onClick={() => { setType('paragraphs'); setCount(5); }}>
                Blog Post
              </ToolButton>
            </div>
          </div>
        </div>

        {generated && (
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Generated Output</label>
            <pre className="whitespace-pre-wrap text-sm text-gray-700 dark:text-gray-200 leading-relaxed bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 rounded-xl p-4 max-h-80 overflow-y-auto font-mono">
              {generated}
            </pre>
          </div>
        )}

        <ToolActionBar rightContent={generated ? `${wordCount} words • ${generated.length} chars` : null}>
          <ToolButton onClick={generate}>Generate Copy</ToolButton>
          <CopyButton text={generated} label="Copy Output" />
          <ToolButton
            variant="secondary"
            onClick={() => downloadTextFile(generated, `lorem.${ext}`)}
            disabled={!generated}
          >
            Download .{ext}
          </ToolButton>
          <ToolButton variant="secondary" onClick={() => setItems([])} disabled={items.length === 0}>
            Clear
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
