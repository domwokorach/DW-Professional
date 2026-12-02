'use client';

import dynamic from 'next/dynamic';
import { useId, useState } from 'react';
import { useMediaQuery } from '@/hooks/use-media-query';
import { previewMeta, terminalTimeline, TERMINAL_TICK_MS, type PreviewKind, pipelineStages, PIPELINE_STAGE_TICKS, PIPELINE_TICK_MS, searchQueries, learningTotal, LEARNING_TICK_MS, eduTotal, EDU_TICK_MS } from '@/data/experience-previews';
import PreviewControls from './PreviewControls';
import { usePreviewPlayer, type Player } from './use-preview-player';

// Each preview is its own chunk: nothing below loads until a card with a preview is rendered, and the
// body mounts once the preview has been on screen, and on phones only while expanded.
// The skeleton also stands in while a chunk loads, so the body never collapses and re-grows (layout shift).
const Skeleton = () => <div className="pv-skeleton" aria-hidden="true" />;
const bodies: Record<PreviewKind, React.ComponentType<{ player: Player }>> = {
  pipeline: dynamic(() => import('./DevOpsPipelinePreview'), { loading: Skeleton }),
  'design-system': dynamic(() => import('./AccessibleDesignSystemPreview'), { loading: Skeleton }),
  terminal: dynamic(() => import('./EngineeringTerminal'), { loading: Skeleton }),
  graph: dynamic(() => import('./Neo4jGraphPreview'), { loading: Skeleton }),
  wordpress: dynamic(() => import('./WordPressEditorPreview'), { loading: Skeleton }),
  learning: dynamic(() => import('./LearningWorkspacePreview'), { loading: Skeleton }),
  education: dynamic(() => import('./QualificationProgressionPreview'), { loading: Skeleton }),
};

/** Total ticks and tick length per preview (kept next to the components that read them). */
const timing: Record<PreviewKind, [number, number]> = {
  pipeline: [pipelineStages.length * PIPELINE_STAGE_TICKS + 4, PIPELINE_TICK_MS],
  'design-system': [70, 100],
  terminal: [terminalTimeline.total + 10, TERMINAL_TICK_MS],
  graph: [16 + 12 * searchQueries.length, 100],
  wordpress: [7 * 8, 100],
  learning: [learningTotal, LEARNING_TICK_MS],
  education: [eduTotal, EDU_TICK_MS],
};

/** Frame shared by all the previews: label, disclaimer, body, and one consistent control row. */
export default function ExperiencePreview({ kind }: { kind: PreviewKind }) {
  const meta = previewMeta[kind];
  const id = useId();
  const [open, setOpen] = useState(false); // phones only: wider screens always show the panel
  const [expanded, setExpanded] = useState(false);
  const player = usePreviewPlayer(...timing[kind]);
  const Body = bodies[kind];
  const compact = useMediaQuery('(max-width:720px)');
  const showPanel = !compact || open;
  return (
    <div data-kind={kind} className={`pv${expanded ? ' is-expanded' : ''}${open ? ' is-open' : ''}`} ref={player.ref} role="group" aria-labelledby={`${id}-t`}>
      {compact ? (
        <button type="button" className="pv-head pv-head--toggle" aria-expanded={open} aria-controls={`${id}-b`} onClick={() => setOpen(!open)}>
          <span id={`${id}-t`}>{meta.title}</span><span className="pv-badge">Simulated</span>
        </button>
      ) : (
        <div className="pv-head"><span id={`${id}-t`}>{meta.title}</span><span className="pv-badge">Simulated</span></div>
      )}
      {showPanel && (
        <div className="pv-panel" id={`${id}-b`}>
          <p className="pv-note">{meta.disclaimer}</p>
          <div className="pv-body">{player.seen ? <Body player={player} /> : <Skeleton />}</div>
          <PreviewControls player={player} expanded={expanded} onToggleExpand={() => setExpanded(!expanded)} label={meta.title} />
        </div>
      )}
    </div>
  );
}
