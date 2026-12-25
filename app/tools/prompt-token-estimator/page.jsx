'use client';
import { useMemo, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_INPUT_CLASS,
  TOOL_TEXTAREA_CLASS,
  TOOL_PANEL_CLASS,
  ToolButton,
  ToolActionBar,
  CopyButton,
} from '../../components/ToolUI';

// Representative editable pricing tiers ($ per 1M tokens)
const MODEL_TIERS = [
  { name: 'Fast / Flash Tier', inputPerM: 0.15, outputPerM: 0.60, context: '128k–1M' },
  { name: 'Balanced / Sonnet Tier', inputPerM: 3.0, outputPerM: 15.0, context: '200k' },
  { name: 'Flagship / Pro Tier', inputPerM: 2.5, outputPerM: 10.0, context: '128k–2M' },
  { name: 'Reasoning / Heavy Tier', inputPerM: 15.0, outputPerM: 60.0, context: '200k' },
];

function estimateTokens(text) {
  if (!text.trim()) return 0;
  // Heuristic combining word pieces, punctuation, and code symbols (~4 chars/token)
  const charEst = text.length / 4;
  const wordParts = text.match(/[A-Za-z0-9]+|[^\sA-Za-z0-9]/g) || [];
  const wordEst = wordParts.length * 0.85;
  return Math.max(1, Math.round((charEst + wordEst) / 2));
}

export default function PromptTokenEstimatorPage() {
  const [prompt, setPrompt] = useState(
    'You are a senior Next.js architect. Review the following API handler for security vulnerabilities, performance bottlenecks, and missing edge-case validation.'
  );
  const [expectedOutput, setExpectedOutput] = useState(500);
  const [requests, setRequests] = useState(1000);

  const stats = useMemo(() => {
    const tokens = estimateTokens(prompt);
    const words = prompt.trim() ? prompt.trim().split(/\s+/).length : 0;
    const chars = prompt.length;
    return { tokens, words, chars };
  }, [prompt]);

  const rows = useMemo(() => {
    return MODEL_TIERS.map((tier) => {
      const perReq =
        (stats.tokens / 1_000_000) * tier.inputPerM +
        (expectedOutput / 1_000_000) * tier.outputPerM;
      const total = perReq * Math.max(1, requests);
      return { ...tier, perReq, total };
    });
  }, [stats.tokens, expectedOutput, requests]);

  const summary = `Input Tokens: ~${stats.tokens} | Output Tokens: ${expectedOutput} | Requests: ${requests}\n${rows
    .map((r) => `${r.name}: $${r.perReq.toFixed(6)}/req | $${r.total.toFixed(2)} total`)
    .join('\n')}`;

  return (
    <ToolPageWrapper
      title="🤖 AI Prompt Token & Cost Estimator"
      description="Approximate LLM token counts and compare input/output API costs across model tiers"
    >
      <div className="space-y-5">
        <div className={TOOL_PANEL_CLASS}>
          <label className={TOOL_LABEL_CLASS}>System / User Prompt</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className={`${TOOL_TEXTAREA_CLASS} h-44 font-sans`}
            placeholder="Paste your prompt or context document here..."
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Est. Input Tokens', value: `~${stats.tokens}` },
            { label: 'Words', value: stats.words },
            { label: 'Characters', value: stats.chars },
            { label: 'Chars / Token', value: stats.tokens ? (stats.chars / stats.tokens).toFixed(1) : '0.0' },
          ].map((m) => (
            <div key={m.label} className={`${TOOL_PANEL_CLASS} !p-3.5 text-center`}>
              <div className="text-xl font-bold font-mono text-[#7c3aed] dark:text-[#a78bfa]">{m.value}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{m.label}</div>
            </div>
          ))}
        </div>

        <div className={`${TOOL_PANEL_CLASS} grid sm:grid-cols-2 gap-4`}>
          <div>
            <label className={TOOL_LABEL_CLASS}>Expected Output Tokens per Call</label>
            <input
              type="number"
              min="0"
              value={expectedOutput}
              onChange={(e) => setExpectedOutput(Math.max(0, parseInt(e.target.value, 10) || 0))}
              className={`${TOOL_INPUT_CLASS} font-mono`}
            />
          </div>
          <div>
            <label className={TOOL_LABEL_CLASS}>Estimated Monthly Requests</label>
            <input
              type="number"
              min="1"
              value={requests}
              onChange={(e) => setRequests(Math.max(1, parseInt(e.target.value, 10) || 1))}
              className={`${TOOL_INPUT_CLASS} font-mono`}
            />
          </div>
        </div>

        <div className={TOOL_PANEL_CLASS}>
          <label className={TOOL_LABEL_CLASS}>Estimated Cost Comparison (USD)</label>
          <div className="overflow-x-auto mt-2">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700 text-xs uppercase text-gray-500 dark:text-gray-400">
                  <th className="py-2 pr-3">Tier</th>
                  <th className="py-2 px-3">Input / 1M</th>
                  <th className="py-2 px-3">Output / 1M</th>
                  <th className="py-2 px-3">Per Call</th>
                  <th className="py-2 pl-3 text-right">{requests.toLocaleString()} Calls</th>
                </tr>
              </thead>
              <tbody className="font-mono text-xs sm:text-sm">
                {rows.map((r) => (
                  <tr key={r.name} className="border-b last:border-b-0 border-gray-100 dark:border-gray-800">
                    <td className="py-2.5 pr-3 font-sans font-semibold text-gray-900 dark:text-white">{r.name}</td>
                    <td className="py-2.5 px-3 text-gray-600 dark:text-gray-300">${r.inputPerM.toFixed(2)}</td>
                    <td className="py-2.5 px-3 text-gray-600 dark:text-gray-300">${r.outputPerM.toFixed(2)}</td>
                    <td className="py-2.5 px-3 text-gray-700 dark:text-gray-200">${r.perReq.toFixed(5)}</td>
                    <td className="py-2.5 pl-3 text-right font-bold text-[#7c3aed] dark:text-[#a78bfa]">${r.total.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-gray-400 mt-3">
            Note: Token counts use a client-side heuristic (~4 chars/token). Exact counts and live pricing vary by provider tokenizer and plan.
          </p>
        </div>

        <ToolActionBar>
          <CopyButton text={summary} label="Copy Estimate" />
          <ToolButton variant="secondary" onClick={() => setPrompt('')} disabled={!prompt}>
            Clear Prompt
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
