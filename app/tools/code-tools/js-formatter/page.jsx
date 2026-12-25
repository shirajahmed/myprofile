'use client';
import { CodeFormatterTool } from '../../../components/ToolUI';

const SAMPLE_JS = `function greet(user){const msg="Hello, "+user.name+"!";if(user.active){console.log(msg);return {ok:true,message:msg};}return {ok:false};}`;

const validateBrackets = (code) => {
  const stack = [];
  const pairs = { ')': '(', '}': '{', ']': '[' };
  let inString = null;
  let inLineComment = false;
  let inBlockComment = false;

  for (let i = 0; i < code.length; i++) {
    const ch = code[i];
    const next = code[i + 1];

    if (inLineComment) {
      if (ch === '\n') inLineComment = false;
      continue;
    }
    if (inBlockComment) {
      if (ch === '*' && next === '/') {
        inBlockComment = false;
        i++;
      }
      continue;
    }
    if (inString) {
      if (ch === inString && code[i - 1] !== '\\') inString = null;
      continue;
    }
    if (ch === '/' && next === '/') {
      inLineComment = true;
      i++;
      continue;
    }
    if (ch === '/' && next === '*') {
      inBlockComment = true;
      i++;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      inString = ch;
      continue;
    }
    if (ch === '(' || ch === '{' || ch === '[') {
      stack.push(ch);
    } else if (ch === ')' || ch === '}' || ch === ']') {
      if (stack.pop() !== pairs[ch]) {
        return `Warning: Unmatched "${ch}" detected at character ${i + 1}. Output may need manual review.`;
      }
    }
  }
  if (inString) return `Warning: Unclosed string literal (${inString}).`;
  if (stack.length > 0) return `Warning: ${stack.length} unclosed bracket(s) (${stack.join(' ')}).`;
  return '';
};

const formatJS = (js, indentStr = '  ') => {
  let out = '';
  let depth = 0;
  let inString = null;
  let inLineComment = false;
  let inBlockComment = false;

  for (let i = 0; i < js.length; i++) {
    const ch = js[i];
    const next = js[i + 1];

    if (inLineComment) {
      out += ch;
      if (ch === '\n') {
        inLineComment = false;
        out += indentStr.repeat(depth);
      }
      continue;
    }
    if (inBlockComment) {
      out += ch;
      if (ch === '*' && next === '/') {
        out += '/';
        i++;
        inBlockComment = false;
      }
      continue;
    }
    if (inString) {
      out += ch;
      if (ch === inString && js[i - 1] !== '\\') inString = null;
      continue;
    }
    if (ch === '/' && next === '/') {
      inLineComment = true;
      out += '//';
      i++;
      continue;
    }
    if (ch === '/' && next === '*') {
      inBlockComment = true;
      out += '/*';
      i++;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      inString = ch;
      out += ch;
      continue;
    }

    if (ch === '{') {
      depth++;
      out = out.trimEnd() + ' {\n' + indentStr.repeat(depth);
    } else if (ch === '}') {
      depth = Math.max(0, depth - 1);
      out = out.trimEnd() + '\n' + indentStr.repeat(depth) + '}';
      if (next && next !== ';' && next !== ',' && next !== ')' && next !== '}') {
        out += '\n' + indentStr.repeat(depth);
      }
    } else if (ch === ';') {
      out += ';\n' + indentStr.repeat(depth);
    } else if (ch === '\n') {
      if (!out.endsWith('\n' + indentStr.repeat(depth))) {
        out = out.trimEnd() + '\n' + indentStr.repeat(depth);
      }
    } else if (ch === ' ' || ch === '\t') {
      if (!out.endsWith(' ') && !out.endsWith('\n') && !out.endsWith(indentStr)) {
        out += ' ';
      }
    } else {
      out += ch;
    }
  }

  return out
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/g, ''))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
};

const minifyJS = (js) => {
  let out = '';
  let inString = null;
  let inLineComment = false;
  let inBlockComment = false;

  for (let i = 0; i < js.length; i++) {
    const ch = js[i];
    const next = js[i + 1];

    if (inLineComment) {
      if (ch === '\n') inLineComment = false;
      continue;
    }
    if (inBlockComment) {
      if (ch === '*' && next === '/') {
        inBlockComment = false;
        i++;
      }
      continue;
    }
    if (inString) {
      out += ch;
      if (ch === inString && js[i - 1] !== '\\') inString = null;
      continue;
    }
    if (ch === '/' && next === '/') {
      inLineComment = true;
      i++;
      continue;
    }
    if (ch === '/' && next === '*') {
      inBlockComment = true;
      i++;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      inString = ch;
      out += ch;
      continue;
    }
    if (/\s/.test(ch)) {
      const prev = out[out.length - 1];
      if (prev && /[a-zA-Z0-9_$]/.test(prev) && next && /[a-zA-Z0-9_$]/.test(next)) {
        out += ' ';
      }
      continue;
    }
    out += ch;
  }

  return out.trim();
};

export default function JSFormatter() {
  return (
    <CodeFormatterTool
      title="⚡ JavaScript Formatter & Minifier"
      description="String- and comment-safe JS formatter/minifier with bracket validation and export"
      languageLabel="JavaScript"
      fileExtension="js"
      mimeType="application/javascript;charset=utf-8"
      defaultMode="format"
      sampleCode={SAMPLE_JS}
      onValidate={validateBrackets}
      modes={[
        { id: 'format', label: 'Format', actionLabel: 'Format JS' },
        { id: 'minify', label: 'Minify', actionLabel: 'Minify JS' },
      ]}
      onProcess={(input, mode, indentStr) =>
        mode === 'format' ? formatJS(input, indentStr) : minifyJS(input)
      }
      placeholder="Paste your JavaScript code here..."
    />
  );
}
