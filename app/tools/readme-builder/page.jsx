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
  downloadTextFile,
} from '../../components/ToolUI';

const BADGES = [
  'Next.js', 'React', 'TypeScript', 'TailwindCSS', 'Node.js', 'PostgreSQL', 'Shopify', 'Docker',
];

export default function ReadmeBuilderPage() {
  const [name, setName] = useState('Awesome Project');
  const [tagline, setTagline] = useState('Fast, modern full-stack web application built with Next.js.');
  const [install, setInstall] = useState('npm install\nnpm run dev');
  const [features, setFeatures] = useState('- Blazing fast App Router architecture\n- Accessible dark/light UI\n- Production-ready API validation');
  const [license, setLicense] = useState('MIT');
  const [stack, setStack] = useState(['Next.js', 'React', 'TailwindCSS']);

  const toggleBadge = (b) => {
    setStack((prev) => (prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]));
  };

  const markdown = useMemo(() => {
    const badges = stack
      .map(
        (b) =>
          `![${b}](https://img.shields.io/badge/${encodeURIComponent(b)}-7c3aed?style=flat-square&logoColor=white)`
      )
      .join(' ');
    return `# ${name}\n\n${tagline}\n\n${badges}\n\n## Features\n\n${features}\n\n## Getting Started\n\n\`\`\`bash\n${install}\n\`\`\`\n\n## License\n\nDistributed under the **${license}** License.`;
  }, [name, tagline, stack, features, install, license]);

  return (
    <ToolPageWrapper
      title="📘 README.md & GitHub Badge Builder"
      description="Assemble polished GitHub project READMEs with shields.io badges and download README.md"
    >
      <div className="space-y-5">
        <div className="grid lg:grid-cols-2 gap-4">
          <div className={`${TOOL_PANEL_CLASS} space-y-3.5`}>
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className={TOOL_LABEL_CLASS}>Project Name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} className={TOOL_INPUT_CLASS} />
              </div>
              <div>
                <label className={TOOL_LABEL_CLASS}>License</label>
                <input value={license} onChange={(e) => setLicense(e.target.value)} className={TOOL_INPUT_CLASS} />
              </div>
            </div>
            <div>
              <label className={TOOL_LABEL_CLASS}>Tagline</label>
              <input value={tagline} onChange={(e) => setTagline(e.target.value)} className={TOOL_INPUT_CLASS} />
            </div>
            <div>
              <label className={TOOL_LABEL_CLASS}>Tech Stack Badges</label>
              <div className="flex flex-wrap gap-1.5">
                {BADGES.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => toggleBadge(b)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-all ${
                      stack.includes(b)
                        ? 'bg-[#7c3aed] text-white border-transparent'
                        : 'bg-white dark:bg-gray-900/70 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className={TOOL_LABEL_CLASS}>Features (Markdown bullets)</label>
              <textarea value={features} onChange={(e) => setFeatures(e.target.value)} className={`${TOOL_TEXTAREA_CLASS} h-24 font-sans`} />
            </div>
            <div>
              <label className={TOOL_LABEL_CLASS}>Install / Run Commands</label>
              <textarea value={install} onChange={(e) => setInstall(e.target.value)} className={`${TOOL_TEXTAREA_CLASS} h-20`} />
            </div>
          </div>

          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Generated README.md</label>
            <textarea value={markdown} readOnly className={`${TOOL_TEXTAREA_CLASS} h-[420px]`} spellCheck={false} />
          </div>
        </div>

        <ToolActionBar>
          <CopyButton text={markdown} label="Copy Markdown" />
          <ToolButton variant="secondary" onClick={() => downloadTextFile(markdown, 'README.md', 'text/markdown;charset=utf-8')}>
            Download README.md
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
