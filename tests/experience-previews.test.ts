import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { earlierExperience, experience } from '../src/data/experience';
import { graphEdges, graphNodes, learningPhases, learningSceneAt, learningScenes, LEARNING_SCENE_TICKS, learningTotal, previewForRole, previewMeta, roleKey, typedLines, searchQueries, terminalFrame, terminalScript, terminalTimeline } from '../src/data/experience-previews';

const keys = new Set(
  [...experience, ...earlierExperience].flatMap((e) => ('roles' in e ? e.roles.map((r) => `${e.employer}|${r.title}`) : [`${e.organisation ?? ''}|${e.title}`])),
);

describe('experience previews', () => {
  it('maps exactly six previews, each to an approved role', () => {
    const entries = Object.entries(previewForRole);
    assert.equal(entries.length, 6);
    assert.equal(new Set(entries.map(([, k]) => k)).size, 6);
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

  it('looks up roles with and without an organisation or employer', () => {
    assert.equal(roleKey({ title: 'Professional Development' }), '|Professional Development');
    assert.equal(roleKey({ title: 'Software Engineer' }, 'Lloyds Banking Group'), 'Lloyds Banking Group|Software Engineer');
    assert.equal(previewForRole[roleKey({ title: 'Professional Development' })], 'learning');
  });

  it('learning workspace: four scenes, typed progressively, ending complete and labelled illustrative', () => {
    assert.deepEqual(learningScenes.map((s) => s.id), ['frontend', 'api', 'database', 'testing']);
    assert.equal(learningSceneAt(0), 0);
    assert.equal(learningSceneAt(LEARNING_SCENE_TICKS * 2), 2);
    assert.equal(learningSceneAt(learningTotal), 3);
    const lines = learningScenes[0].source.lines;
    assert.equal(typedLines(lines, 0).join(''), '');
    assert.equal(typedLines(lines, 1).join(''), lines.join(''));
    assert.ok(typedLines(lines, 0.5).join('').length < lines.join('').length);
    assert.deepEqual(learningPhases(0), { source: 0, result: 0, command: 0, output: 0 });
    const end = learningPhases(LEARNING_SCENE_TICKS);
    assert.ok(end.source === 1 && end.result === 1 && end.command === 1 && end.output === 1);
    assert.match(previewMeta.learning.disclaimer, /not real runs/);
  });
});

describe('education progression', () => {
  it('takes titles and grades from the education record, in GNVQ, First, National order', async () => {
    const { educationStages, educationFrame, eduTotal, previewMeta } = await import('../src/data/experience-previews');
    const { education } = await import('../src/data/experience');
    assert.deepEqual(educationStages.map((s) => `${s.title} (${s.code})`), ['GNVQ (M)', 'BTEC First Diploma (M)', 'BTEC National Diploma (MMP)']);
    for (const s of educationStages) assert.ok(education[0].qualifications.includes(`${s.title} (${s.code})`));
    assert.deepEqual(educationStages.map((s) => s.grade), ['Merit', 'Merit', 'Merit, Merit, Pass']);
    assert.ok(previewMeta.education.disclaimer.length > 0);
    assert.equal(educationFrame(0).line, 0);
    assert.equal(educationFrame(0).stages[0].card, 0);
    const end = educationFrame(eduTotal);
    assert.equal(end.line, 1);
    assert.ok(end.stages.every((s) => s.card === 1 && s.badge === 1));
  });

  it('draws the line fully before the first card appears, then reveals cards in order', async () => {
    const { educationFrame, EDU_LINE_TICKS, EDU_STAGE_TICKS } = await import('../src/data/experience-previews');
    assert.equal(educationFrame(EDU_LINE_TICKS).line, 1);
    assert.equal(educationFrame(EDU_LINE_TICKS - 1).stages[0].card, 0);
    const mid = educationFrame(EDU_LINE_TICKS + EDU_STAGE_TICKS);
    assert.equal(mid.stages[0].card, 1);
    assert.ok(mid.stages[1].card < mid.stages[0].card || mid.stages[1].card === 0);
  });
});
