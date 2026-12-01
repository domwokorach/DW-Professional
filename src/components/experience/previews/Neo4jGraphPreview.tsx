'use client';

import { useEffect, useRef, useState } from 'react';
import { automationSteps, graphEdges, graphNodes, searchQueries } from '@/data/experience-previews';
import type { Player } from './use-preview-player';

export const GRAPH_AUTOMATION_TICKS = 16;
export const GRAPH_QUERY_TICKS = 12;
export const GRAPH_TOTAL = GRAPH_AUTOMATION_TICKS + GRAPH_QUERY_TICKS * searchQueries.length;

/** Synthetic organisation graph, Python automation strip and simulated AI search. Fixed layout: ten nodes do not need a force simulation. */
export default function Neo4jGraphPreview({ player }: { player: Player }) {
  const [picked, setPicked] = useState<string | null>(null);
  const [manual, setManual] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const timer = useRef<number>(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const auto = player.tick - GRAPH_AUTOMATION_TICKS;
  const autoQuery = auto >= 0 ? Math.min(searchQueries.length - 1, Math.floor(auto / GRAPH_QUERY_TICKS)) : -1;
  const qi = manual ?? autoQuery;
  const searching = busy || (manual === null && auto >= 0 && auto % GRAPH_QUERY_TICKS < 4 && player.tick < player.total);
  const query = qi >= 0 ? searchQueries[qi] : null;
  const stage = Math.min(automationSteps.length - 1, Math.floor((player.tick / GRAPH_AUTOMATION_TICKS) * automationSteps.length));
  const reveal = player.tick / (GRAPH_AUTOMATION_TICKS * 0.6);

  const related = new Set<string>(picked ? [picked, ...graphEdges.flatMap(([a, b]) => (a === picked ? [b] : b === picked ? [a] : []))] : []);
  const hits = new Set(!searching && query ? query.hits : []);
  const lit = (id: string) => related.has(id) || hits.has(id);
  const edgeLit = ([a, b]: [string, string]) => (picked ? a === picked || b === picked : hits.has(a) && hits.has(b));
  const byId = Object.fromEntries(graphNodes.map((n) => [n.id, n]));

  const run = (i: number) => { window.clearTimeout(timer.current); setManual(i); setPicked(null); setBusy(true); timer.current = window.setTimeout(() => setBusy(false), 700); };

  return (
    <div className="pv-graph">
      <ol className="pv-auto" aria-label="Python automation progression">
        {automationSteps.map((s, i) => <li key={s} className={i <= stage ? 'is-on' : ''} aria-current={i === stage ? 'step' : undefined}>{s}</li>)}
      </ol>
      <svg viewBox="0 0 400 250" className="pv-graph__svg" role="group" aria-label="Illustrative organisation graph. Select a node to highlight its relationships.">
        {graphEdges.map(([a, b], i) => <line key={i} className={edgeLit([a, b]) ? 'is-lit' : undefined} x1={byId[a].x} y1={byId[a].y} x2={byId[b].x} y2={byId[b].y} style={{ opacity: Math.min(1, reveal) }} />)}
        {graphNodes.map((n, i) => (
          <g key={n.id} className={`pv-node pv-node--${n.kind}${lit(n.id) ? ' is-lit' : ''}`} transform={`translate(${n.x} ${n.y})`} tabIndex={0} role="button" aria-pressed={picked === n.id}
            aria-label={`${n.label}, ${n.kind}`} style={{ opacity: Math.min(1, Math.max(0, reveal * 1.4 - i * 0.08)) }}
            onClick={() => { setPicked(picked === n.id ? null : n.id); setManual(null); }}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setPicked(picked === n.id ? null : n.id); setManual(null); } }}>
            <circle r="11" /><text y="24" textAnchor="middle">{n.label}</text>
          </g>
        ))}
      </svg>
      <div className="pv-search" role="search">
        <div className="pv-search__field" aria-live="polite"><span aria-hidden="true">⌕</span>{query ? query.query : 'Ask the knowledge graph…'}{searching && <i className="pv-spinner" aria-label="Searching" />}</div>
        <div className="pv-chips">{searchQueries.map((q, i) => <button key={q.query} type="button" className="pv-btn pv-btn--chip" aria-pressed={qi === i} onClick={() => run(i)}>{q.query}</button>)}</div>
        {query && !searching && <ul className="pv-results" aria-label="Illustrative search results">{query.results.map((r) => <li key={r}>{r}</li>)}</ul>}
      </div>
    </div>
  );
}
