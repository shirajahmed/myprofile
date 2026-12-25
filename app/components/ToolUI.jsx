"use client";
import { useState } from "react";
import ToolPageWrapper from "./ToolPageWrapper";

export const TOOL_LABEL_CLASS =
  "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5";

export const TOOL_INPUT_CLASS =
  "w-full h-10 px-3.5 bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-[#7c3aed] focus:border-transparent focus:outline-none transition-shadow text-sm";

export const TOOL_TEXTAREA_CLASS =
  "w-full p-3.5 bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-[#7c3aed] focus:border-transparent focus:outline-none transition-shadow font-mono text-sm resize-none";

export const TOOL_RANGE_CLASS =
  "w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[#7c3aed]";

export const TOOL_BTN_PRIMARY =
  "h-10 px-5 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#7c3aed] to-indigo-600 hover:from-indigo-600 hover:to-[#7c3aed] text-white rounded-xl text-sm font-semibold shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed";

export const TOOL_BTN_SECONDARY =
  "h-10 px-4 inline-flex items-center justify-center gap-2 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed";

export const TOOL_BTN_SM_PRIMARY =
  "h-8 px-3 inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-[#7c3aed] to-indigo-600 hover:from-indigo-600 hover:to-[#7c3aed] text-white rounded-lg text-xs font-semibold shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed";

export const TOOL_BTN_SM_SECONDARY =
  "h-8 px-3 inline-flex items-center justify-center gap-1.5 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-lg text-xs font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed";

export const TOOL_PILL_ACTIVE =
  "h-9 px-3.5 inline-flex items-center justify-center gap-1.5 rounded-xl text-sm font-medium transition-all border bg-gradient-to-r from-[#7c3aed] to-indigo-600 text-white border-transparent shadow-sm";

export const TOOL_PILL_INACTIVE =
  "h-9 px-3.5 inline-flex items-center justify-center gap-1.5 rounded-xl text-sm font-medium transition-all border bg-white dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-[#7c3aed]/50";

export const TOOL_PANEL_CLASS =
  "bg-gray-50/80 dark:bg-gray-800/40 border border-gray-200/80 dark:border-gray-700/80 rounded-xl p-4 sm:p-5";

export const TOOL_ERROR_CLASS =
  "p-3.5 bg-red-50 dark:bg-red-500/15 border border-red-200 dark:border-red-500/40 rounded-xl text-sm text-red-700 dark:text-red-300";

export function ToolButton({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  children,
  ...props
}) {
  const styles =
    size === "sm"
      ? variant === "primary"
        ? TOOL_BTN_SM_PRIMARY
        : TOOL_BTN_SM_SECONDARY
      : variant === "primary"
        ? TOOL_BTN_PRIMARY
        : TOOL_BTN_SECONDARY;

  return (
    <button type={type} className={`${styles} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function ToolActionBar({ children, rightContent = null }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gray-200/80 dark:border-gray-700/80">
      <div className="flex flex-wrap items-center gap-3">{children}</div>
      {rightContent && <div className="text-xs font-mono text-gray-500 dark:text-gray-400">{rightContent}</div>}
    </div>
  );
}

export function ToolTabs({ items, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => {
        const id = item.id ?? item.value ?? item;
        const label = item.label ?? item;
        const icon = item.icon;
        const isActive = active === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            className={isActive ? TOOL_PILL_ACTIVE : TOOL_PILL_INACTIVE}
          >
            {icon && <span>{icon}</span>}
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function CopyButton({ text, label = "Copy", size = "md", className = "" }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <ToolButton
      variant="secondary"
      size={size}
      onClick={handleCopy}
      disabled={!text}
      className={className}
    >
      {copied ? "✓ Copied!" : label}
    </ToolButton>
  );
}

export function downloadTextFile(content, filename, mimeType = "text/plain;charset=utf-8") {
  if (!content || typeof window === "undefined") return;
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function CodeFormatterTool({
  title,
  description,
  languageLabel,
  fileExtension = "txt",
  mimeType = "text/plain;charset=utf-8",
  modes,
  defaultMode,
  sampleCode = "",
  onProcess,
  onValidate = null,
  enablePreview = false,
  placeholder = "Paste your code here...",
}) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState(defaultMode || modes[0].id);
  const [indent, setIndent] = useState("2");
  const [error, setError] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  const activeModeObj = modes.find((m) => m.id === mode) || modes[0];
  const indentStr = indent === "tab" ? "\t" : " ".repeat(Number(indent));

  const handleRun = () => {
    if (!input.trim()) return;
    if (onValidate) {
      const validationError = onValidate(input);
      setError(validationError || "");
    } else {
      setError("");
    }
    setOutput(onProcess(input, mode, indentStr));
  };

  const savings =
    output && input.length > 0
      ? Math.round(((input.length - output.length) / input.length) * 100)
      : null;

  return (
    <ToolPageWrapper title={title} description={description}>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <ToolTabs items={modes} active={mode} onChange={setMode} />
            <select
              value={indent}
              onChange={(e) => setIndent(e.target.value)}
              aria-label="Indentation"
              className="h-9 px-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-xs font-medium text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-[#7c3aed] focus:outline-none"
            >
              <option value="2">2 Spaces</option>
              <option value="4">4 Spaces</option>
              <option value="tab">Tab</option>
            </select>
          </div>

          <div className="flex items-center gap-3">
            {output && (
              <span className="text-xs font-mono text-gray-500 dark:text-gray-400">
                {new Blob([input]).size}B → {new Blob([output]).size}B
                {savings !== null && savings !== 0 && (
                  <span
                    className={`ml-1.5 font-semibold ${
                      savings > 0 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"
                    }`}
                  >
                    ({savings > 0 ? `-${savings}%` : `+${Math.abs(savings)}%`})
                  </span>
                )}
              </span>
            )}
            {sampleCode && (
              <ToolButton
                size="sm"
                variant="secondary"
                onClick={() => {
                  setInput(sampleCode);
                  setError("");
                }}
              >
                Load Sample
              </ToolButton>
            )}
          </div>
        </div>

        {error && <div className={TOOL_ERROR_CLASS}>{error}</div>}

        <div className="grid md:grid-cols-2 gap-4">
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Input {languageLabel}</label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className={`${TOOL_TEXTAREA_CLASS} h-72`}
              placeholder={placeholder}
              spellCheck={false}
            />
          </div>
          <div className={TOOL_PANEL_CLASS}>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Output
              </label>
              {enablePreview && output && (
                <button
                  type="button"
                  onClick={() => setShowPreview((p) => !p)}
                  className="text-xs font-semibold text-[#7c3aed] dark:text-[#a78bfa] hover:underline"
                >
                  {showPreview ? "Hide Preview" : "Live Preview"}
                </button>
              )}
            </div>
            <textarea
              value={output}
              readOnly
              className={`${TOOL_TEXTAREA_CLASS} h-72`}
              placeholder={`Processed ${languageLabel} will appear here...`}
              spellCheck={false}
            />
          </div>
        </div>

        {enablePreview && showPreview && output && (
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Sandboxed Live Preview</label>
            <iframe
              title="HTML Preview"
              sandbox=""
              srcDoc={output}
              className="w-full h-64 bg-white rounded-xl border border-gray-200 dark:border-gray-700"
            />
          </div>
        )}

        <ToolActionBar>
          <ToolButton onClick={handleRun} disabled={!input.trim()}>
            {activeModeObj.actionLabel}
          </ToolButton>
          <CopyButton text={output} label="Copy Output" />
          <ToolButton
            variant="secondary"
            onClick={() =>
              downloadTextFile(output, `formatted.${fileExtension}`, mimeType)
            }
            disabled={!output}
          >
            Download .{fileExtension}
          </ToolButton>
          <ToolButton
            variant="secondary"
            onClick={() => {
              setInput("");
              setOutput("");
              setError("");
              setShowPreview(false);
            }}
            disabled={!input && !output}
          >
            Clear
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
