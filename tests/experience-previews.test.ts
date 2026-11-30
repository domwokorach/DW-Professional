import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { earlierExperience, experience } from '../src/data/experience';
import { graphEdges, graphNodes, previewForRole, searchQueries, terminalFrame, terminalScript, terminalTimeline } from '../src/data/experience-previews';

const keys = new Set(
  [...experience, ...earlierExperience].flatMap((e) => ('roles' in e ? e.roles.map((r) => `${e.employer}|${r.title}`) : [`${e.organisation ?? ''}|${e.title}`])),
);

describe('experience previews', () => {
  it('maps exactly five previews, each to an approved role', () => {
    const entries = Object.entries(previewForRole);
    assert.equal(entries.length, 5);
    assert.equal(new Set(entries.map(([, k]) => k)).size, 5);
    for (const [key] of entries) assert.ok(keys.has(key), `no approved role for ${key}`);
  });

  it('types commands one character at a time and ends on the full transcript', () => {
    assert.equal(terminalFrame(0)[0].text, '');
    assert.equal(terminalFrame(3)[0].text, 'git'.slice(0, 3));
    const last = terminalFrame(terminalTimeline.total);
    assert.equal(last.length, terminalScript.length);
    assert.equal(last.at(-1)?.text, '✓ Workflow completed successfully');
  });

  it('keeps graph data internally consistent and synthetic', () => {
    const ids = new Set(graphNodes.map((n) => n.id));
    for (const [a, b] of graphEdges) assert.ok(ids.has(a) && ids.has(b));
    for (const q of searchQueries) for (const h of q.hits) assert.ok(ids.has(h));
    assert.ok(graphNodes.every((n) => !/@|\d{4,}/.test(n.label)));
  });
});
