'use client';
import { useMemo, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_TEXTAREA_CLASS,
  TOOL_PANEL_CLASS,
  ToolButton,
  ToolActionBar,
  CopyButton,
} from '../../components/ToolUI';

const STOP_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of',
  'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'it', 'this', 'that',
  'as', 'from', 'your', 'you', 'we', 'i', 'they', 'their', 'has', 'have',
]);

export default function WordCounter() {
  const [text, setText] = useState('');

  const analysis = useMemo(() => {
    const trimmed = text.trim();
    const wordsArr = trimmed ? trimmed.split(/\s+/) : [];
    const wordCount = wordsArr.length;
    const sentences = trimmed ? text.split(/[.!?]+/).filter((s) => s.trim()).length : 0;
    const paragraphs = trimmed ? text.split(/\n\s*\n/).filter((p) => p.trim()).length : 0;

    const freq = {};
    for (const raw of wordsArr) {
      const w = raw.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (w.length < 3 || STOP_WORDS.has(w)) continue;
      freq[w] = (freq[w] || 0) + 1;
    }
    const keywords = Object.entries(freq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([word, count]) => ({
        word,
        count,
        pct: wordCount ? ((count / wordCount) * 100).toFixed(1) : '0.0',
      }));

    const totalWordChars = wordsArr.reduce((sum, w) => sum + w.length, 0);

    return {
      characters: text.length,
      charactersNoSpaces: text.replace(/\s/g, '').length,
      words: wordCount,
      sentences,
      paragraphs,
      readingTime: Math.ceil(wordCount / 200),
      speakingTime: Math.ceil(wordCount / 130),
      avgWordLen: wordCount ? (totalWordChars / wordCount).toFixed(1) : '0.0',
      avgSentenceLen: sentences ? (wordCount / sentences).toFixed(1) : '0.0',
      keywords,
    };
  }, [text]);

  const statItems = [
    { label: 'Words', value: analysis.words },
    { label: 'Characters', value: analysis.characters },
    { label: 'No Spaces', value: analysis.charactersNoSpaces },
    { label: 'Sentences', value: analysis.sentences },
    { label: 'Paragraphs', value: analysis.paragraphs },
    { label: 'Read / Speak', value: `${analysis.readingTime}m / ${analysis.speakingTime}m` },
  ];

  const limits = [
    { label: 'SEO Meta Description', max: 160 },
    { label: 'X / Twitter Post', max: 280 },
    { label: 'LinkedIn Post', max: 3000 },
  ];

  const statsSummary = `Words: ${analysis.words} | Characters: ${analysis.characters} | Sentences: ${analysis.sentences} | Paragraphs: ${analysis.paragraphs} | Reading Time: ${analysis.readingTime} min | Speaking Time: ${analysis.speakingTime} min`;

  return (
    <ToolPageWrapper
      title="📝 Word Counter & Text Analyzer"
      description="Count words, characters, reading/speaking time, keyword density, and social/SEO limits"
    >
      <div className="space-y-5">
        <div className={TOOL_PANEL_CLASS}>
          <label className={TOOL_LABEL_CLASS}>Text Input</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className={`${TOOL_TEXTAREA_CLASS} h-48 font-sans`}
            placeholder="Type or paste your article, post, or SEO description here..."
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {statItems.map(({ label, value }) => (
            <div key={label} className={`${TOOL_PANEL_CLASS} text-center !p-3.5`}>
              <div className="text-xl font-bold font-mono text-[#7c3aed] dark:text-[#a78bfa]">{value}</div>
              <div className="text-xs font-medium text-gray-500 dark:text-gray-400 mt-1">{label}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className={TOOL_PANEL_CLASS}>
            <h3 className={TOOL_LABEL_CLASS}>Platform Character Limits</h3>
            <div className="space-y-3 mt-2">
              {limits.map(({ label, max }) => {
                const pct = Math.min(100, Math.round((analysis.characters / max) * 100));
                const over = analysis.characters > max;
                return (
                  <div key={label}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-700 dark:text-gray-300 font-medium">{label}</span>
                      <span className={`font-mono ${over ? 'text-red-500 font-semibold' : 'text-gray-500 dark:text-gray-400'}`}>
                        {analysis.characters} / {max}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-200 ${over ? 'bg-red-500' : 'bg-gradient-to-r from-[#7c3aed] to-indigo-600'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className={TOOL_PANEL_CLASS}>
            <h3 className={TOOL_LABEL_CLASS}>Top Keyword Density</h3>
            {analysis.keywords.length === 0 ? (
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                Start typing to see your most frequently used meaningful words.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2 mt-2">
                {analysis.keywords.map((kw) => (
                  <span
                    key={kw.word}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 text-xs"
                  >
                    <span className="font-semibold text-gray-800 dark:text-gray-200">{kw.word}</span>
                    <span className="font-mono text-[#7c3aed] dark:text-[#a78bfa]">
                      {kw.count} ({kw.pct}%)
                    </span>
                  </span>
                ))}
              </div>
            )}
            <p className="text-xs font-mono text-gray-500 dark:text-gray-400 mt-4">
              Avg word: {analysis.avgWordLen} chars • Avg sentence: {analysis.avgSentenceLen} words
            </p>
          </div>
        </div>

        <ToolActionBar>
          <CopyButton text={statsSummary} label="Copy Stats" />
          <CopyButton text={text} label="Copy Text" />
          <ToolButton variant="secondary" onClick={() => setText('')} disabled={!text}>
            Clear
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
