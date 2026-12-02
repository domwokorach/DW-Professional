'use client';

import type { EngineeringStatus, ToolStatus } from '@/lib/engineering/types';
import EngineeringSummary from './EngineeringSummary';
import ToolCard from './ToolCard';
import { TOOL_META } from './tool-meta';

/**
 * Live engineering status: a compact summary and eight quality cards. Each card shows only its own tool's evidence. When the server
 * did not send tool results (an older answer) every card is Unavailable rather than inferred from a workflow.
 */
export default function ToolsDashboard({ status, loading, stale }: { status: EngineeringStatus | null; loading: boolean; stale: boolean }) {
  const byId = new Map<string, ToolStatus>((status?.tools ?? []).map((t) => [t.id, t]));
  const tools = loading ? [] : TOOL_META.map((m) => byId.get(m.id)).filter((t): t is ToolStatus => Boolean(t));
  return (
    <div className="eng-live__groups" aria-label="Live engineering status">
      <EngineeringSummary status={status} tools={tools} loading={loading} stale={stale} total={TOOL_META.length} />
      <ul className="eng-tools">
        {TOOL_META.map((meta, i) => <ToolCard key={meta.id} meta={meta} tool={byId.get(meta.id) ?? null} loading={loading} stale={stale} index={i} />)}
      </ul>
    </div>
  );
}
