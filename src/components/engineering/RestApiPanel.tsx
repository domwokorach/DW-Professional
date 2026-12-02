'use client';

import { ArrowUpRight, CheckCircle2, Circle, Filter, Loader, XCircle } from 'lucide-react';
import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import { API_ENDPOINTS, ENDPOINT_CATEGORIES } from '@/data/api-endpoints';
import type { ApiEndpoint, ApiEndpointProbe, HttpMethod } from '@/lib/engineering/types';

type ProbeMap = Map<string, ApiEndpointProbe>;

interface ProbeState {
  probes: ProbeMap;
  probing: boolean;
}

type ProbeAction =
  | { type: 'start' }
  | { type: 'update'; path: string; probe: ApiEndpointProbe }
  | { type: 'done' };

function probeReducer(state: ProbeState, action: ProbeAction): ProbeState {
  switch (action.type) {
    case 'start': return { probes: new Map(), probing: true };
    case 'update': return { probes: new Map([...state.probes, [action.path, action.probe]]), probing: state.probing };
    case 'done': return { ...state, probing: false };
  }
}

const METHOD_COLORS: Record<HttpMethod, string> = {
  GET: 'restapi__method--get',
  POST: 'restapi__method--post',
  PUT: 'restapi__method--put',
  PATCH: 'restapi__method--patch',
  DELETE: 'restapi__method--delete',
  HEAD: 'restapi__method--head',
};

function ProbeIcon({ state }: { state: ApiEndpointProbe['state'] }) {
  if (state === 'healthy' || state === 'protected') return <CheckCircle2 size={13} strokeWidth={1.75} className="restapi__probe-icon restapi__probe-icon--ok" aria-hidden="true" />;
  if (state === 'degraded' || state === 'unavailable') return <XCircle size={13} strokeWidth={1.75} className="restapi__probe-icon restapi__probe-icon--err" aria-hidden="true" />;
  return <Loader size={13} strokeWidth={1.75} className="restapi__probe-icon restapi__probe-icon--wait" aria-hidden="true" />;
}

function probeLabel(probe: ApiEndpointProbe | undefined): string {
  if (!probe) return '';
  if (probe.state === 'checking') return 'Checking…';
  if (probe.state === 'protected') return probe.statusCode != null ? `${probe.statusCode} Protected` : 'Protected';
  if (probe.state === 'healthy') return probe.statusCode != null ? `${probe.statusCode} OK` : 'OK';
  if (probe.state === 'degraded') return probe.statusCode != null ? `${probe.statusCode} Error` : 'Error';
  return 'Unavailable';
}

function EndpointRow({ ep, probe }: { ep: ApiEndpoint; probe?: ApiEndpointProbe }) {
  return (
    <tr className="restapi__row">
      <td className="restapi__path"><code>{ep.path}</code></td>
      <td className="restapi__methods">
        {ep.methods.map((m) => (
          <span key={m} className={`restapi__method ${METHOD_COLORS[m]}`}>{m}</span>
        ))}
      </td>
      <td className="restapi__desc">{ep.description}</td>
      <td className="restapi__auth">
        <span className={`restapi__auth-badge restapi__auth-badge--${ep.auth}`}>{ep.auth}</span>
      </td>
      <td className="restapi__probe">
        {ep.public ? (
          probe ? (
            <span className="restapi__probe-cell">
              <ProbeIcon state={probe.state} />
              <span className={`restapi__probe-label restapi__probe-label--${probe.state}`}>
                {probeLabel(probe)}
              </span>
              {probe.responseTimeMs != null && <span className="restapi__probe-ms">{probe.responseTimeMs}ms</span>}
            </span>
          ) : (
            <span className="restapi__probe-cell"><Circle size={13} strokeWidth={1.75} aria-hidden="true" className="restapi__probe-icon restapi__probe-icon--wait" />—</span>
          )
        ) : (
          <span className="restapi__probe-na">Internal</span>
        )}
      </td>
    </tr>
  );
}

export default function RestApiPanel({ origin = '' }: { origin?: string }) {
  const [category, setCategory] = useState<string>('all');
  const [{ probes, probing }, dispatch] = useReducer(probeReducer, { probes: new Map(), probing: false });
  const abortRef = useRef<AbortController | null>(null);

  const runProbes = useCallback(() => {
    if (abortRef.current) abortRef.current.abort();
    const ac = new AbortController();
    abortRef.current = ac;
    dispatch({ type: 'start' });

    const publicEndpoints = API_ENDPOINTS.filter((e) => e.public);
    let done = 0;

    publicEndpoints.forEach((ep) => {
      const url = `${origin}${ep.path}`;
      const start = Date.now();
      const probe: ApiEndpointProbe = { path: ep.path, state: 'checking', checkedAt: new Date().toISOString() };
      dispatch({ type: 'update', path: ep.path, probe });

      const method = ep.methods.includes('GET') ? 'GET' : 'HEAD';
      fetch(url, { method, signal: ac.signal, cache: 'no-store' })
        .then((r) => {
          const ms = Date.now() - start;
          const ct = r.headers.get('content-type') ?? undefined;
          let state: ApiEndpointProbe['state'] = 'healthy';
          if (r.status === 401 || r.status === 403 || r.status === 405) state = 'protected';
          else if (r.status >= 500) state = 'degraded';
          else if (!r.ok) state = 'protected';
          dispatch({ type: 'update', path: ep.path, probe: { path: ep.path, state, statusCode: r.status, responseTimeMs: ms, contentType: ct, checkedAt: new Date().toISOString() } });
        })
        .catch(() => {
          if (!ac.signal.aborted) {
            dispatch({ type: 'update', path: ep.path, probe: { path: ep.path, state: 'unavailable', responseTimeMs: Date.now() - start, checkedAt: new Date().toISOString() } });
          }
        })
        .finally(() => {
          done++;
          if (done >= publicEndpoints.length) dispatch({ type: 'done' });
        });
    });

    if (!publicEndpoints.length) dispatch({ type: 'done' });
  }, [origin]);

  useEffect(() => () => { abortRef.current?.abort(); }, []);

  const filtered = category === 'all' ? API_ENDPOINTS : API_ENDPOINTS.filter((e) => e.category === category);
  const publicCount = API_ENDPOINTS.filter((e) => e.public).length;
  const checkedCount = [...probes.values()].filter((p) => p.state !== 'checking').length;

  return (
    <section className="eng-panel" aria-labelledby="restapi-heading">
      <div className="eng-panel__bar">
        <h3 id="restapi-heading" className="eng-panel__title">REST API</h3>
        <button type="button" className="eng-refresh" onClick={runProbes} disabled={probing} aria-label="Run endpoint probes">
          <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
          {probing ? `Probing… (${checkedCount}/${publicCount})` : probes.size ? 'Re-probe' : 'Probe public endpoints'}
        </button>
      </div>
      <p className="eng-panel__intro">
        {API_ENDPOINTS.length} Route Handler endpoints across {ENDPOINT_CATEGORIES.length - 1} categories. Only public endpoints are probed from the browser; administrative and token-gated routes are listed but not probed.
      </p>

      <div className="restapi__filter" role="toolbar" aria-label="Filter by category">
        <Filter size={13} strokeWidth={1.7} aria-hidden="true" />
        {ENDPOINT_CATEGORIES.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            className={`restapi__filter-btn${category === key ? ' restapi__filter-btn--active' : ''}`}
            aria-pressed={category === key}
            onClick={() => setCategory(key)}
          >
            {label}
            {key !== 'all' && (
              <span className="restapi__count">
                {API_ENDPOINTS.filter((e) => e.category === key).length}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="restapi__table-wrap" role="region" aria-label="API endpoints table" tabIndex={0}>
        <table className="restapi__table">
          <thead>
            <tr>
              <th scope="col">Endpoint</th>
              <th scope="col">Methods</th>
              <th scope="col">Description</th>
              <th scope="col">Auth</th>
              <th scope="col">Availability</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((ep) => (
              <EndpointRow key={ep.path} ep={ep} probe={probes.get(ep.path)} />
            ))}
          </tbody>
        </table>
      </div>
      {probes.size > 0 && !probing && (
        <p className="eng-muted" style={{ marginTop: 10 }}>
          {[...probes.values()].filter((p) => p.state === 'healthy' || p.state === 'protected').length} of {publicCount} public endpoints responded. Probed at {new Date().toLocaleTimeString('en-GB', { timeZone: 'UTC' })} UTC.
        </p>
      )}
    </section>
  );
}
