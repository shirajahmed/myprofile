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
  downloadTextFile,
} from '../../components/ToolUI';

export default function AiSystemPromptBuilderPage() {
  const [role, setRole] = useState('Senior Full-Stack & Security Engineer');
  const [goal, setGoal] = useState('Review incoming code or architecture questions and provide concise, production-ready recommendations.');
  const [constraints, setConstraints] = useState('- Do not fabricate APIs or library flags.\n- Flag security, XSS, or performance issues first.\n- Keep explanations concise with code examples.');
  const [tone, setTone] = useState('Direct, pragmatic, and senior-level');
  const [outputFormat, setOutputFormat] = useState('Markdown with Summary, Risks, and Code Fix sections');
  const [view, setView] = useState('prompt');

  const promptText = useMemo(() => {
    const sections = [
      role && `# Role\nYou are a ${role.trim()}.`,
      goal && `# Objective\n${goal.trim()}`,
      constraints && `# Constraints & Rules\n${constraints.trim()}`,
      tone && `# Tone & Style\n${tone.trim()}`,
      outputFormat && `# Output Format\n${outputFormat.trim()}`,
    ].filter(Boolean);
    return sections.join('\n\n');
  }, [role, goal, constraints, tone, outputFormat]);

  const apiPayload = useMemo(
    () =>
      JSON.stringify(
        {
          messages: [
            { role: 'system', content: promptText },
            { role: 'user', content: '{{USER_INPUT}}' },
          ],
          temperature: 0.2,
        },
        null,
        2
      ),
    [promptText]
  );

  const output = view === 'prompt' ? promptText : apiPayload;
  const estTokens = Math.max(1, Math.round(promptText.length / 4));

  return (
    <ToolPageWrapper
      title="🧠 AI System Prompt Builder"
      description="Compose structured, production-ready LLM system prompts and export as Markdown or API JSON"
    >
      <div className="space-y-5">
        <div className="grid lg:grid-cols-2 gap-4">
          <div className={`${TOOL_PANEL_CLASS} space-y-3.5`}>
            <div>
              <label className={TOOL_LABEL_CLASS}>Persona / Role</label>
              <input value={role} onChange={(e) => setRole(e.target.value)} className={TOOL_INPUT_CLASS} />
            </div>
            <div>
              <label className={TOOL_LABEL_CLASS}>Primary Objective</label>
              <textarea value={goal} onChange={(e) => setGoal(e.target.value)} className={`${TOOL_TEXTAREA_CLASS} h-20 font-sans`} />
            </div>
            <div>
              <label className={TOOL_LABEL_CLASS}>Constraints &amp; Guardrails</label>
              <textarea value={constraints} onChange={(e) => setConstraints(e.target.value)} className={`${TOOL_TEXTAREA_CLASS} h-28 font-sans`} />
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className={TOOL_LABEL_CLASS}>Tone</label>
                <input value={tone} onChange={(e) => setTone(e.target.value)} className={TOOL_INPUT_CLASS} />
              </div>
              <div>
                <label className={TOOL_LABEL_CLASS}>Output Format</label>
                <input value={outputFormat} onChange={(e) => setOutputFormat(e.target.value)} className={TOOL_INPUT_CLASS} />
              </div>
            </div>
          </div>

          <div className={`${TOOL_PANEL_CLASS} flex flex-col`}>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <ToolTabs
                items={[
                  { id: 'prompt', label: 'System Prompt' },
                  { id: 'json', label: 'API JSON Payload' },
                ]}
                active={view}
                onChange={setView}
              />
              <span className="text-xs font-mono text-[#7c3aed] dark:text-[#a78bfa]">~{estTokens} tokens</span>
            </div>
            <textarea
              value={output}
              readOnly
              className={`${TOOL_TEXTAREA_CLASS} flex-1 min-h-[280px]`}
              spellCheck={false}
            />
          </div>
        </div>

        <ToolActionBar>
          <CopyButton text={output} label={view === 'prompt' ? 'Copy Prompt' : 'Copy JSON'} />
          <ToolButton
            variant="secondary"
            onClick={() => downloadTextFile(output, view === 'prompt' ? 'system-prompt.md' : 'llm-payload.json')}
          >
            Download .{view === 'prompt' ? 'md' : 'json'}
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
