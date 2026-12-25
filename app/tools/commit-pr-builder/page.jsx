'use client';
import { useMemo, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_INPUT_CLASS,
  TOOL_TEXTAREA_CLASS,
  TOOL_PANEL_CLASS,
  ToolTabs,
  ToolButton,
  ToolActionBar,
  CopyButton,
} from '../../components/ToolUI';

const TYPES = ['feat', 'fix', 'perf', 'refactor', 'docs', 'chore', 'test'];

export default function CommitPrBuilderPage() {
  const [view, setView] = useState('commit');
  const [type, setType] = useState('feat');
  const [scope, setScope] = useState('tools');
  const [summary, setSummary] = useState('add code snippet image exporter');
  const [breaking, setBreaking] = useState(false);
  const [bullets, setBullets] = useState('Added Canvas 2x Retina PNG export\nAdded Royal Violet and Obsidian themes\nAdded macOS window chrome toggle');
  const [testing, setTesting] = useState('Ran npm run build and verified PNG export locally.');

  const commitMsg = useMemo(() => {
    const scopePart = scope.trim() ? `(${scope.trim()})` : '';
    const bang = breaking ? '!' : '';
    const header = `${type}${scopePart}${bang}: ${summary.trim() || 'update'}`;
    const body = bullets
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => `- ${l}`)
      .join('\n');
    const footer = breaking ? '\n\nBREAKING CHANGE: Review API/behavior changes before upgrading.' : '';
    return body ? `${header}\n\n${body}${footer}` : `${header}${footer}`;
  }, [type, scope, summary, breaking, bullets]);

  const prMarkdown = useMemo(() => {
    const scopePart = scope.trim() ? `(${scope.trim()})` : '';
    const changes = bullets
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => `- ${l}`)
      .join('\n');
    return `## Summary\n${type}${scopePart}: ${summary.trim()}\n\n## Changes\n${changes || '- Updated implementation'}\n\n## Testing\n- [x] ${testing.trim()}\n\n${breaking ? '> ⚠️ **Breaking Change** — Please review migration notes.\n' : ''}`;
  }, [type, scope, summary, bullets, testing, breaking]);

  const output = view === 'commit' ? commitMsg : prMarkdown;

  return (
    <ToolPageWrapper
      title="🧾 Conventional Commit & PR Builder"
      description="Craft clean Conventional Commit messages and structured Pull Request Markdown descriptions"
    >
      <div className="space-y-5">
        <div className="grid lg:grid-cols-2 gap-4">
          <div className={`${TOOL_PANEL_CLASS} space-y-3.5`}>
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className={TOOL_LABEL_CLASS}>Commit Type</label>
                <select value={type} onChange={(e) => setType(e.target.value)} className={`${TOOL_INPUT_CLASS} font-mono`}>
                  {TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={TOOL_LABEL_CLASS}>Scope (optional)</label>
                <input value={scope} onChange={(e) => setScope(e.target.value)} className={`${TOOL_INPUT_CLASS} font-mono`} placeholder="auth, ui, api" />
              </div>
            </div>
            <div>
              <label className={TOOL_LABEL_CLASS}>Short Summary</label>
              <input value={summary} onChange={(e) => setSummary(e.target.value)} className={TOOL_INPUT_CLASS} />
            </div>
            <label className="inline-flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
              <input type="checkbox" checked={breaking} onChange={(e) => setBreaking(e.target.checked)} className="accent-[#7c3aed]" />
              Breaking Change (!)
            </label>
            <div>
              <label className={TOOL_LABEL_CLASS}>Key Changes (one per line)</label>
              <textarea value={bullets} onChange={(e) => setBullets(e.target.value)} className={`${TOOL_TEXTAREA_CLASS} h-24 font-sans`} />
            </div>
            <div>
              <label className={TOOL_LABEL_CLASS}>Testing Notes</label>
              <input value={testing} onChange={(e) => setTesting(e.target.value)} className={TOOL_INPUT_CLASS} />
            </div>
          </div>

          <div className={`${TOOL_PANEL_CLASS} flex flex-col`}>
            <div className="mb-3">
              <ToolTabs
                items={[
                  { id: 'commit', label: 'Commit Message' },
                  { id: 'pr', label: 'PR Description' },
                ]}
                active={view}
                onChange={setView}
              />
            </div>
            <textarea value={output} readOnly className={`${TOOL_TEXTAREA_CLASS} flex-1 min-h-[260px]`} spellCheck={false} />
          </div>
        </div>

        <ToolActionBar>
          <CopyButton text={output} label={view === 'commit' ? 'Copy Commit' : 'Copy PR Markdown'} />
          <ToolButton variant="secondary" onClick={() => setSummary('')}>
            Clear Summary
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
