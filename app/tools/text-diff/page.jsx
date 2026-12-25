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

const SAMPLE_A = `function fetchUser(id) {\n  const url = "/api/user/" + id;\n  return fetch(url).then(r => r.json());\n}\n\nconsole.log("done");`;
const SAMPLE_B = `async function fetchUser(id) {\n  const url = \`/api/v2/users/\${id}\`;\n  const res = await fetch(url);\n  if (!res.ok) throw new Error("Request failed");\n  return res.json();\n}\n\nconsole.log("done");`;

function computeLcsDiff(aLines, bLines, ignoreWhitespace, ignoreCase) {
  const norm = (s) => {
    let v = s;
    if (ignoreWhitespace) v = v.trim().replace(/\s+/g, ' ');
    if (ignoreCase) v = v.toLowerCase();
    return v;
  };

  const n = aLines.length;
  const m = bLines.length;
  const dp = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));

  for (let i = n - 1; i >= 0; i--) {
    const ai = norm(aLines[i]);
    for (let j = m - 1; j >= 0; j--) {
      if (ai === norm(bLines[j])) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const result = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (norm(aLines[i]) === norm(bLines[j])) {
      result.push({ type: 'same', left: aLines[i], right: bLines[j], leftNo: i + 1, rightNo: j + 1 });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      result.push({ type: 'remove', left: aLines[i], right: null, leftNo: i + 1, rightNo: null });
      i++;
    } else {
      result.push({ type: 'add', left: null, right: bLines[j], leftNo: null, rightNo: j + 1 });
      j++;
    }
  }
  while (i < n) {
    result.push({ type: 'remove', left: aLines[i], right: null, leftNo: i + 1, rightNo: null });
    i++;
  }
  while (j < m) {
    result.push({ type: 'add', left: null, right: bLines[j], leftNo: null, rightNo: j + 1 });
    j++;
  }
  return result;
}

export default function TextDiff() {
  const [text1, setText1] = useState(SAMPLE_A);
  const [text2, setText2] = useState(SAMPLE_B);
  const [viewMode, setViewMode] = useState('unified');
  const [ignoreWhitespace, setIgnoreWhitespace] = useState(false);
  const [ignoreCase, setIgnoreCase] = useState(false);

  const diff = useMemo(() => {
    if (!text1 && !text2) return [];
    const aLines = text1.split('\n');
    const bLines = text2.split('\n');
    return computeLcsDiff(aLines, bLines, ignoreWhitespace, ignoreCase);
  }, [text1, text2, ignoreWhitespace, ignoreCase]);

  const stats = useMemo(() => {
    let added = 0;
    let removed = 0;
    let same = 0;
    for (const d of diff) {
      if (d.type === 'add') added++;
      else if (d.type === 'remove') removed++;
      else same++;
    }
    return { added, removed, same };
  }, [diff]);

  const patchText = useMemo(
    () =>
      diff
        .map((d) =>
          d.type === 'add' ? `+ ${d.right}` : d.type === 'remove' ? `- ${d.left}` : `  ${d.left}`
        )
        .join('\n'),
    [diff]
  );

  return (
    <ToolPageWrapper
      title="🔍 Text Diff Checker"
      description="LCS-based diff engine with unified & side-by-side views, ignore options, and patch export"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ToolTabs
            items={[
              { id: 'unified', label: 'Unified' },
              { id: 'split', label: 'Side-by-Side' },
            ]}
            active={viewMode}
            onChange={setViewMode}
          />
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-gray-600 dark:text-gray-300">
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={ignoreWhitespace}
                onChange={(e) => setIgnoreWhitespace(e.target.checked)}
                className="accent-[#7c3aed]"
              />
              Ignore whitespace
            </label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={ignoreCase}
                onChange={(e) => setIgnoreCase(e.target.checked)}
                className="accent-[#7c3aed]"
              />
              Ignore case
            </label>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Original (A)</label>
            <textarea
              value={text1}
              onChange={(e) => setText1(e.target.value)}
              className={`${TOOL_TEXTAREA_CLASS} h-44`}
              placeholder="Paste original text..."
              spellCheck={false}
            />
          </div>
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Modified (B)</label>
            <textarea
              value={text2}
              onChange={(e) => setText2(e.target.value)}
              className={`${TOOL_TEXTAREA_CLASS} h-44`}
              placeholder="Paste modified text..."
              spellCheck={false}
            />
          </div>
        </div>

        <ToolActionBar
          rightContent={
            diff.length > 0 ? (
              <span className="flex items-center gap-3">
                <span className="text-emerald-600 dark:text-emerald-400">+{stats.added}</span>
                <span className="text-red-600 dark:text-red-400">-{stats.removed}</span>
                <span className="text-gray-500">{stats.same} unchanged</span>
              </span>
            ) : null
          }
        >
          <ToolButton
            variant="secondary"
            onClick={() => {
              const tmp = text1;
              setText1(text2);
              setText2(tmp);
            }}
          >
            ⇄ Swap A / B
          </ToolButton>
          <CopyButton text={patchText} label="Copy Diff" />
          <ToolButton
            variant="secondary"
            onClick={() => downloadTextFile(patchText, 'changes.patch', 'text/plain;charset=utf-8')}
            disabled={!patchText}
          >
            Download .patch
          </ToolButton>
          <ToolButton
            variant="secondary"
            onClick={() => {
              setText1(SAMPLE_A);
              setText2(SAMPLE_B);
            }}
          >
            Sample
          </ToolButton>
          <ToolButton
            variant="secondary"
            onClick={() => {
              setText1('');
              setText2('');
            }}
            disabled={!text1 && !text2}
          >
            Clear
          </ToolButton>
        </ToolActionBar>

        {diff.length > 0 && (
          <div className="rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden font-mono text-xs sm:text-sm">
            {viewMode === 'unified' ? (
              diff.map((d, idx) => (
                <div
                  key={idx}
                  className={`flex items-start gap-3 px-3 py-1.5 border-b last:border-b-0 border-gray-100 dark:border-gray-800 ${
                    d.type === 'add'
                      ? 'bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                      : d.type === 'remove'
                        ? 'bg-red-50/80 dark:bg-red-950/40 text-red-900 dark:text-red-200'
                        : 'bg-white dark:bg-[#131318] text-gray-700 dark:text-gray-300'
                  }`}
                >
                  <span className="w-8 text-right text-xs opacity-50 select-none flex-shrink-0">
                    {d.leftNo ?? ''}
                  </span>
                  <span className="w-8 text-right text-xs opacity-50 select-none flex-shrink-0">
                    {d.rightNo ?? ''}
                  </span>
                  <span className="w-4 font-bold select-none flex-shrink-0">
                    {d.type === 'add' ? '+' : d.type === 'remove' ? '-' : ' '}
                  </span>
                  <span className="whitespace-pre-wrap break-all flex-1">
                    {d.type === 'add' ? d.right : d.left}
                  </span>
                </div>
              ))
            ) : (
              diff.map((d, idx) => (
                <div
                  key={idx}
                  className="grid md:grid-cols-2 border-b last:border-b-0 border-gray-100 dark:border-gray-800"
                >
                  <div
                    className={`flex gap-2.5 px-3 py-1.5 ${
                      d.type === 'remove'
                        ? 'bg-red-50/80 dark:bg-red-950/40 text-red-900 dark:text-red-200'
                        : 'bg-white dark:bg-[#131318] text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <span className="w-7 text-right text-xs opacity-50 select-none flex-shrink-0">
                      {d.leftNo ?? ''}
                    </span>
                    <span className="whitespace-pre-wrap break-all flex-1">{d.left ?? ''}</span>
                  </div>
                  <div
                    className={`flex gap-2.5 px-3 py-1.5 md:border-l border-gray-200 dark:border-gray-800 ${
                      d.type === 'add'
                        ? 'bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                        : 'bg-white dark:bg-[#131318] text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <span className="w-7 text-right text-xs opacity-50 select-none flex-shrink-0">
                      {d.rightNo ?? ''}
                    </span>
                    <span className="whitespace-pre-wrap break-all flex-1">{d.right ?? ''}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </ToolPageWrapper>
  );
}
