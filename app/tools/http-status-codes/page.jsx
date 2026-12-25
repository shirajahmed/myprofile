'use client';
import { useMemo, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_INPUT_CLASS,
  TOOL_PANEL_CLASS,
  ToolTabs,
  CopyButton,
} from '../../components/ToolUI';

const CODES = [
  { code: 100, group: '1xx', name: 'Continue', desc: 'Initial part of request received; client may continue sending body.' },
  { code: 101, group: '1xx', name: 'Switching Protocols', desc: 'Server agrees to switch protocol (e.g. HTTP → WebSocket).' },
  { code: 200, group: '2xx', name: 'OK', desc: 'Standard success response for GET, PUT, PATCH, or DELETE.' },
  { code: 201, group: '2xx', name: 'Created', desc: 'Resource successfully created (typical for POST).' },
  { code: 202, group: '2xx', name: 'Accepted', desc: 'Request accepted for async background processing.' },
  { code: 204, group: '2xx', name: 'No Content', desc: 'Succeeded with no response body (common for DELETE).' },
  { code: 301, group: '3xx', name: 'Moved Permanently', desc: 'URL permanently moved; SEO link equity transfers to Location header.' },
  { code: 302, group: '3xx', name: 'Found', desc: 'Temporary redirect to another URL.' },
  { code: 304, group: '3xx', name: 'Not Modified', desc: 'Cached client version is still valid (ETag / If-Modified-Since).' },
  { code: 307, group: '3xx', name: 'Temporary Redirect', desc: 'Temporary redirect preserving the HTTP method.' },
  { code: 308, group: '3xx', name: 'Permanent Redirect', desc: 'Permanent redirect preserving the HTTP method.' },
  { code: 400, group: '4xx', name: 'Bad Request', desc: 'Malformed JSON, missing fields, or invalid client payload.' },
  { code: 401, group: '4xx', name: 'Unauthorized', desc: 'Authentication required or invalid/expired token.' },
  { code: 403, group: '4xx', name: 'Forbidden', desc: 'Authenticated, but lacks permission to access this resource.' },
  { code: 404, group: '4xx', name: 'Not Found', desc: 'Requested endpoint or resource does not exist.' },
  { code: 405, group: '4xx', name: 'Method Not Allowed', desc: 'HTTP method (e.g. POST) is not supported on this route.' },
  { code: 409, group: '4xx', name: 'Conflict', desc: 'State conflict such as duplicate email or stale version.' },
  { code: 413, group: '4xx', name: 'Payload Too Large', desc: 'Request body exceeds server upload limit.' },
  { code: 422, group: '4xx', name: 'Unprocessable Entity', desc: 'Valid syntax, but semantic validation failed.' },
  { code: 429, group: '4xx', name: 'Too Many Requests', desc: 'Rate limit exceeded; send Retry-After header.' },
  { code: 500, group: '5xx', name: 'Internal Server Error', desc: 'Unexpected unhandled server exception.' },
  { code: 502, group: '5xx', name: 'Bad Gateway', desc: 'Upstream service or proxy returned an invalid response.' },
  { code: 503, group: '5xx', name: 'Service Unavailable', desc: 'Server overloaded or down for maintenance.' },
  { code: 504, group: '5xx', name: 'Gateway Timeout', desc: 'Upstream server failed to respond in time.' },
];

const BADGE = {
  '1xx': 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
  '2xx': 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
  '3xx': 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
  '4xx': 'bg-orange-500/15 text-orange-600 dark:text-orange-400',
  '5xx': 'bg-red-500/15 text-red-600 dark:text-red-400',
};

export default function HttpStatusCodesPage() {
  const [group, setGroup] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CODES.filter((c) => {
      const matchG = group === 'all' || c.group === group;
      const matchQ =
        !q ||
        String(c.code).includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.desc.toLowerCase().includes(q);
      return matchG && matchQ;
    });
  }, [group, query]);

  return (
    <ToolPageWrapper
      title="📡 HTTP Status Code Lookup"
      description="Searchable 1xx–5xx HTTP status reference with practical REST API usage guidance"
    >
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <ToolTabs
            items={[
              { id: 'all', label: 'All' },
              { id: '1xx', label: '1xx' },
              { id: '2xx', label: '2xx' },
              { id: '3xx', label: '3xx' },
              { id: '4xx', label: '4xx' },
              { id: '5xx', label: '5xx' },
            ]}
            active={group}
            onChange={setGroup}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search code (e.g. 429, auth, cache)..."
            className={`${TOOL_INPUT_CLASS} sm:w-72`}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-3.5">
          {filtered.map((item) => (
            <div key={item.code} className={`${TOOL_PANEL_CLASS} !p-4 flex items-start justify-between gap-3`}>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded-lg font-mono text-xs font-bold ${BADGE[item.group]}`}>
                    {item.code}
                  </span>
                  <h2 className="text-sm font-semibold text-gray-900 dark:text-white">{item.name}</h2>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
              <CopyButton text={`${item.code} ${item.name}`} label="Copy" size="sm" />
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className={`${TOOL_PANEL_CLASS} text-center text-sm text-gray-500`}>
            No matching HTTP status codes found.
          </div>
        )}
      </div>
    </ToolPageWrapper>
  );
}
