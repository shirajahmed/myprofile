'use client';
import { useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_TEXTAREA_CLASS,
  TOOL_PANEL_CLASS,
  TOOL_ERROR_CLASS,
  ToolTabs,
  ToolButton,
  ToolActionBar,
  CopyButton,
  downloadTextFile,
} from '../../components/ToolUI';

const SAMPLE_DATA = JSON.stringify(
  {
    id: 101,
    name: 'Shiraj Ahmed',
    email: 'shiraj@example.com',
    active: true,
    skills: ['Next.js', 'Shopify', 'RAG'],
  },
  null,
  2
);

function inferSchema(value) {
  if (value === null) return { type: 'null' };
  if (Array.isArray(value)) {
    return {
      type: 'array',
      items: value.length > 0 ? inferSchema(value[0]) : {},
    };
  }
  if (typeof value === 'object') {
    const properties = {};
    const required = [];
    for (const [k, v] of Object.entries(value)) {
      properties[k] = inferSchema(v);
      required.push(k);
    }
    return { type: 'object', properties, required, additionalProperties: false };
  }
  if (typeof value === 'number') {
    return { type: Number.isInteger(value) ? 'integer' : 'number' };
  }
  return { type: typeof value };
}

function validateAgainstSchema(data, schema, path = '$') {
  const errors = [];
  if (!schema || typeof schema !== 'object') return errors;

  const actualType =
    data === null
      ? 'null'
      : Array.isArray(data)
        ? 'array'
        : typeof data === 'number' && Number.isInteger(data)
          ? 'integer'
          : typeof data;

  if (schema.type) {
    const allowed = Array.isArray(schema.type) ? schema.type : [schema.type];
    const typeMatches =
      allowed.includes(actualType) || (allowed.includes('number') && actualType === 'integer');
    if (!typeMatches) {
      errors.push(`${path}: expected "${allowed.join('|')}" but got "${actualType}"`);
      return errors;
    }
  }

  if (actualType === 'object' && schema.properties) {
    if (Array.isArray(schema.required)) {
      for (const reqKey of schema.required) {
        if (!(reqKey in data)) {
          errors.push(`${path}.${reqKey}: missing required property`);
        }
      }
    }
    for (const [k, v] of Object.entries(data)) {
      if (k in schema.properties) {
        errors.push(...validateAgainstSchema(v, schema.properties[k], `${path}.${k}`));
      } else if (schema.additionalProperties === false) {
        errors.push(`${path}.${k}: unexpected property (additionalProperties: false)`);
      }
    }
  }

  if (actualType === 'array' && schema.items) {
    data.forEach((item, idx) => {
      errors.push(...validateAgainstSchema(item, schema.items, `${path}[${idx}]`));
    });
  }

  return errors;
}

export default function JsonSchemaValidatorPage() {
  const [mode, setMode] = useState('generate');
  const [dataInput, setDataInput] = useState(SAMPLE_DATA);
  const [schemaInput, setSchemaInput] = useState('');
  const [error, setError] = useState('');
  const [validationErrors, setValidationErrors] = useState(null);

  const handleGenerate = () => {
    setError('');
    try {
      const parsed = JSON.parse(dataInput);
      const schema = {
        $schema: 'http://json-schema.org/draft-07/schema#',
        title: 'GeneratedSchema',
        ...inferSchema(parsed),
      };
      setSchemaInput(JSON.stringify(schema, null, 2));
      setValidationErrors(null);
    } catch (e) {
      setError(`Invalid JSON Data: ${e.message}`);
    }
  };

  const handleValidate = () => {
    setError('');
    try {
      const data = JSON.parse(dataInput);
      const schema = JSON.parse(schemaInput);
      const errs = validateAgainstSchema(data, schema);
      setValidationErrors(errs);
    } catch (e) {
      setError(`JSON Parse Error: ${e.message}`);
      setValidationErrors(null);
    }
  };

  return (
    <ToolPageWrapper
      title="📐 JSON Schema Generator & Validator"
      description="Infer Draft-07 JSON Schema from sample JSON and validate API payloads with field-level errors"
    >
      <div className="space-y-5">
        <ToolTabs
          items={[
            { id: 'generate', label: 'Generate Schema' },
            { id: 'validate', label: 'Validate Payload' },
          ]}
          active={mode}
          onChange={setMode}
        />

        {error && <div className={TOOL_ERROR_CLASS}>{error}</div>}

        <div className="grid md:grid-cols-2 gap-4">
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>JSON Payload</label>
            <textarea
              value={dataInput}
              onChange={(e) => setDataInput(e.target.value)}
              className={`${TOOL_TEXTAREA_CLASS} h-72`}
              spellCheck={false}
            />
          </div>
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>JSON Schema (Draft-07)</label>
            <textarea
              value={schemaInput}
              onChange={(e) => setSchemaInput(e.target.value)}
              className={`${TOOL_TEXTAREA_CLASS} h-72`}
              placeholder="Click Generate Schema or paste your own schema..."
              spellCheck={false}
            />
          </div>
        </div>

        {validationErrors !== null && (
          <div
            className={`p-4 rounded-xl border text-sm ${
              validationErrors.length === 0
                ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                : 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300'
            }`}
          >
            {validationErrors.length === 0 ? (
              <p className="font-semibold">✅ Valid! JSON payload matches the schema.</p>
            ) : (
              <div className="space-y-1">
                <p className="font-semibold">❌ Found {validationErrors.length} validation error(s):</p>
                <ul className="list-disc list-inside font-mono text-xs space-y-0.5">
                  {validationErrors.map((err, i) => (
                    <li key={i}>{err}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        <ToolActionBar>
          <ToolButton onClick={handleGenerate}>Generate Schema</ToolButton>
          <ToolButton variant="secondary" onClick={handleValidate} disabled={!schemaInput.trim()}>
            Validate Payload
          </ToolButton>
          <CopyButton text={schemaInput} label="Copy Schema" />
          <ToolButton
            variant="secondary"
            onClick={() => downloadTextFile(schemaInput, 'schema.json', 'application/json')}
            disabled={!schemaInput}
          >
            Download .json
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
