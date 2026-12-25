'use client';
import { useMemo, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_INPUT_CLASS,
  TOOL_PANEL_CLASS,
  ToolTabs,
  ToolButton,
  ToolActionBar,
  CopyButton,
  downloadTextFile,
} from '../../components/ToolUI';

const SETTING_TYPES = [
  'text',
  'textarea',
  'richtext',
  'image_picker',
  'url',
  'color',
  'checkbox',
  'range',
];

export default function ShopifySchemaGeneratorPage() {
  const [sectionName, setSectionName] = useState('Hero Banner');
  const [tag, setTag] = useState('section');
  const [view, setView] = useState('liquid');
  const [settings, setSettings] = useState([
    { type: 'text', id: 'heading', label: 'Heading', defaultVal: 'Build Faster with Shopify OS 2.0' },
    { type: 'color', id: 'bg_color', label: 'Background Color', defaultVal: '#131318' },
  ]);

  const addSetting = () => {
    setSettings((prev) => [
      ...prev,
      { type: 'text', id: `setting_${prev.length + 1}`, label: 'New Setting', defaultVal: '' },
    ]);
  };

  const updateSetting = (idx, field, val) => {
    setSettings((prev) => prev.map((s, i) => (i === idx ? { ...s, [field]: val } : s)));
  };

  const removeSetting = (idx) => {
    setSettings((prev) => prev.filter((_, i) => i !== idx));
  };

  const schemaObj = useMemo(() => {
    return {
      name: sectionName || 'Custom Section',
      tag: tag || 'section',
      class: (sectionName || 'custom-section').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      settings: settings.map((s) => {
        const entry = { type: s.type, id: s.id || 'field', label: s.label || 'Field' };
        if (s.type === 'checkbox') entry.default = false;
        else if (s.type === 'range') {
          entry.min = 0;
          entry.max = 100;
          entry.step = 4;
          entry.unit = 'px';
          entry.default = 40;
        } else if (s.type !== 'image_picker' && s.type !== 'url' && s.defaultVal) {
          entry.default = s.defaultVal;
        }
        return entry;
      }),
      presets: [{ name: sectionName || 'Custom Section' }],
    };
  }, [sectionName, tag, settings]);

  const schemaJson = useMemo(() => JSON.stringify(schemaObj, null, 2), [schemaObj]);

  const fullLiquid = useMemo(() => {
    const vars = settings
      .map((s) => `  <!-- ${s.label} -->\n  {{ section.settings.${s.id || 'field'} }}`)
      .join('\n');
    return `<div class="${schemaObj.class}">\n${vars}\n</div>\n\n{% schema %}\n${schemaJson}\n{% endschema %}`;
  }, [settings, schemaObj.class, schemaJson]);

  const output = view === 'liquid' ? fullLiquid : schemaJson;

  return (
    <ToolPageWrapper
      title="🛍️ Shopify Section {% schema %} Generator"
      description="Visually create Shopify Online Store 2.0 section schemas and Liquid markup"
    >
      <div className="space-y-5">
        <div className={`${TOOL_PANEL_CLASS} grid sm:grid-cols-2 gap-4`}>
          <div>
            <label className={TOOL_LABEL_CLASS}>Section Name</label>
            <input value={sectionName} onChange={(e) => setSectionName(e.target.value)} className={TOOL_INPUT_CLASS} />
          </div>
          <div>
            <label className={TOOL_LABEL_CLASS}>Wrapper HTML Tag</label>
            <select value={tag} onChange={(e) => setTag(e.target.value)} className={TOOL_INPUT_CLASS}>
              <option value="section">section</option>
              <option value="div">div</option>
              <option value="header">header</option>
              <option value="footer">footer</option>
            </select>
          </div>
        </div>

        <div className={`${TOOL_PANEL_CLASS} space-y-3`}>
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
              Section Settings ({settings.length})
            </h2>
            <ToolButton size="sm" onClick={addSetting}>
              + Add Setting
            </ToolButton>
          </div>

          <div className="space-y-2.5">
            {settings.map((s, idx) => (
              <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                <select
                  value={s.type}
                  onChange={(e) => updateSetting(idx, 'type', e.target.value)}
                  className={`${TOOL_INPUT_CLASS} sm:col-span-3 font-mono text-xs`}
                >
                  {SETTING_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <input
                  value={s.id}
                  onChange={(e) => updateSetting(idx, 'id', e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))}
                  placeholder="setting_id"
                  className={`${TOOL_INPUT_CLASS} sm:col-span-3 font-mono text-xs`}
                />
                <input
                  value={s.label}
                  onChange={(e) => updateSetting(idx, 'label', e.target.value)}
                  placeholder="Label"
                  className={`${TOOL_INPUT_CLASS} sm:col-span-3 text-xs`}
                />
                <input
                  value={s.defaultVal}
                  onChange={(e) => updateSetting(idx, 'defaultVal', e.target.value)}
                  placeholder="Default"
                  className={`${TOOL_INPUT_CLASS} sm:col-span-2 text-xs`}
                />
                <ToolButton size="sm" variant="secondary" onClick={() => removeSetting(idx)}>
                  ✕
                </ToolButton>
              </div>
            ))}
          </div>
        </div>

        <div className={TOOL_PANEL_CLASS}>
          <div className="mb-3">
            <ToolTabs
              items={[
                { id: 'liquid', label: 'Full .liquid Section' },
                { id: 'json', label: 'Schema JSON Only' },
              ]}
              active={view}
              onChange={setView}
            />
          </div>
          <pre className="p-4 rounded-xl bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 font-mono text-xs overflow-auto max-h-72 text-gray-800 dark:text-gray-200">
            {output}
          </pre>
        </div>

        <ToolActionBar>
          <CopyButton text={output} label={view === 'liquid' ? 'Copy Liquid' : 'Copy JSON'} />
          <ToolButton
            variant="secondary"
            onClick={() => downloadTextFile(output, `${schemaObj.class}.${view === 'liquid' ? 'liquid' : 'json'}`)}
          >
            Download .{view === 'liquid' ? 'liquid' : 'json'}
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
