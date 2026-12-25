'use client';
import { useMemo, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_TEXTAREA_CLASS,
  TOOL_RANGE_CLASS,
  TOOL_PANEL_CLASS,
  ToolButton,
  ToolActionBar,
  CopyButton,
  downloadTextFile,
} from '../../components/ToolUI';

const SAMPLE_DOC = `Retrieval-Augmented Generation (RAG) combines an information retrieval step with a large language model to ground answers in external knowledge. Before indexing documents into a vector database, text is split into overlapping chunks so semantic context is preserved across boundaries. Choosing a chunk size that is too small drops surrounding context, while overly large chunks dilute embedding relevance and waste token budget during generation. A common starting point is 400 to 800 characters with a 10% to 20% overlap, then tuning based on retrieval recall and answer quality.`;

function splitChunks(text, size, overlap) {
  if (!text.trim()) return [];
  const safeSize = Math.max(50, size);
  const safeOverlap = Math.min(safeSize - 20, Math.max(0, overlap));
  const step = safeSize - safeOverlap;
  const chunks = [];
  for (let start = 0; start < text.length; start += step) {
    const end = Math.min(text.length, start + safeSize);
    const slice = text.slice(start, end);
    chunks.push({
      id: chunks.length + 1,
      start,
      end,
      text: slice,
      overlapLen: chunks.length === 0 ? 0 : Math.min(safeOverlap, slice.length),
      estTokens: Math.max(1, Math.round(slice.length / 4)),
    });
    if (end >= text.length) break;
  }
  return chunks;
}

export default function RagChunkVisualizerPage() {
  const [doc, setDoc] = useState(SAMPLE_DOC);
  const [chunkSize, setChunkSize] = useState(200);
  const [overlap, setOverlap] = useState(40);

  const chunks = useMemo(() => splitChunks(doc, chunkSize, overlap), [doc, chunkSize, overlap]);
  const jsonExport = useMemo(() => JSON.stringify(chunks.map(({ id, start, end, estTokens, text }) => ({ id, start, end, estTokens, text })), null, 2), [chunks]);

  return (
    <ToolPageWrapper
      title="🧩 RAG Text Chunking Visualizer"
      description="Tune chunkSize & chunkOverlap and inspect overlapping chunks for RAG & embedding pipelines"
    >
      <div className="space-y-5">
        <div className={TOOL_PANEL_CLASS}>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Source Document</label>
            <ToolButton size="sm" variant="secondary" onClick={() => setDoc(SAMPLE_DOC)}>
              Load Sample
            </ToolButton>
          </div>
          <textarea
            value={doc}
            onChange={(e) => setDoc(e.target.value)}
            className={`${TOOL_TEXTAREA_CLASS} h-36 font-sans`}
            placeholder="Paste document text to split into overlapping chunks..."
          />
        </div>

        <div className={`${TOOL_PANEL_CLASS} grid md:grid-cols-2 gap-5`}>
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="font-medium text-gray-700 dark:text-gray-300">Chunk Size (chars)</span>
              <span className="font-mono font-semibold text-[#7c3aed] dark:text-[#a78bfa]">{chunkSize}</span>
            </div>
            <input
              type="range"
              min="80"
              max="1200"
              step="20"
              value={chunkSize}
              onChange={(e) => setChunkSize(Number(e.target.value))}
              className={TOOL_RANGE_CLASS}
            />
          </div>
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="font-medium text-gray-700 dark:text-gray-300">Chunk Overlap (chars)</span>
              <span className="font-mono font-semibold text-[#7c3aed] dark:text-[#a78bfa]">{overlap}</span>
            </div>
            <input
              type="range"
              min="0"
              max={Math.max(0, chunkSize - 20)}
              step="10"
              value={Math.min(overlap, chunkSize - 20)}
              onChange={(e) => setOverlap(Number(e.target.value))}
              className={TOOL_RANGE_CLASS}
            />
          </div>
        </div>

        <div className="space-y-3">
          {chunks.map((c) => {
            const head = c.text.slice(0, c.overlapLen);
            const body = c.text.slice(c.overlapLen);
            return (
              <div key={c.id} className={TOOL_PANEL_CLASS}>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs">
                  <span className="font-mono font-bold text-[#7c3aed] dark:text-[#a78bfa]">
                    Chunk #{c.id}
                  </span>
                  <span className="font-mono text-gray-500 dark:text-gray-400">
                    chars [{c.start}..{c.end}] • {c.text.length} chars • ~{c.estTokens} tokens
                  </span>
                </div>
                <p className="text-sm text-gray-800 dark:text-gray-200 leading-relaxed whitespace-pre-wrap break-words bg-white dark:bg-gray-900/70 p-3 rounded-xl border border-gray-200 dark:border-gray-700">
                  {head && (
                    <mark className="bg-amber-300/40 dark:bg-amber-500/30 text-inherit rounded px-0.5" title="Overlapped from previous chunk">
                      {head}
                    </mark>
                  )}
                  {body}
                </p>
              </div>
            );
          })}
        </div>

        <ToolActionBar rightContent={`${chunks.length} chunk(s) • ${doc.length} chars`}>
          <CopyButton text={jsonExport} label="Copy Chunks JSON" />
          <ToolButton
            variant="secondary"
            onClick={() => downloadTextFile(jsonExport, 'rag-chunks.json', 'application/json')}
            disabled={chunks.length === 0}
          >
            Download .json
          </ToolButton>
          <ToolButton variant="secondary" onClick={() => setDoc('')} disabled={!doc}>
            Clear
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
