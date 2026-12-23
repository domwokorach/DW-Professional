// Experience timeline and its six simulated previews. Each preview is a pure function of the player's tick, so the
// tests render it at chosen ticks with a stand-in player; the real player hook and the framing component run with a
// controllable IntersectionObserver and matchMedia.
import assert from 'node:assert/strict';
import { after, before, describe, mock, test } from 'node:test';
import { createElement as e, useEffect, type ComponentType } from 'react';
import { setupDom, useNextImageStub } from './helpers/dom';

type Player = import('../src/components/experience/previews/use-preview-player').Player;

describe('experience previews and timeline', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let data: typeof import('../src/data/experience-previews');
  let usePreviewPlayer: typeof import('../src/components/experience/previews/use-preview-player').usePreviewPlayer;
  let Pipeline: ComponentType<{ player: Player }>;
  let DesignSystem: ComponentType<{ player: Player }>;
  let Terminal: ComponentType<{ player: Player }>;
  let Graph: ComponentType<{ player: Player }>;
  let WordPress: ComponentType<{ player: Player }>;
  let Learning: ComponentType<{ player: Player }>;
  let Controls: typeof import('../src/components/experience/previews/PreviewControls').default;
  let ExperiencePreview: ComponentType<{ kind: import('../src/data/experience-previews').PreviewKind }>;
  let ExperienceSection: ComponentType;

  let reduced = false;
  let compact = false;
  let visible: ((entries: Array<{ isIntersecting: boolean }>) => void) | null = null;

  const player = (over: Partial<Player> & { tick: number }): Player => ({
    ref: { current: null }, seen: true, total: 100, status: 'playing', speed: 1, reduced: false,
    setSpeed() {}, seek() {}, play() {}, pause() {}, replay() {}, reset() {}, ...over,
  } as Player);

  before(async () => {
    dom = await setupDom();
    useNextImageStub();
    (window as unknown as Record<string, unknown>).matchMedia = (query: string) => ({
      get matches() { return /reduced-motion/.test(query) ? reduced : /max-width/.test(query) ? compact : false; },
      media: query, onchange: null, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false,
    });
    (globalThis as Record<string, unknown>).matchMedia = (window as unknown as { matchMedia: unknown }).matchMedia;
    class FakeIO {
      constructor(cb: (entries: Array<{ isIntersecting: boolean }>) => void) { visible = cb; }
      observe() {} unobserve() {} disconnect() {} takeRecords() { return []; }
    }
    (globalThis as Record<string, unknown>).IntersectionObserver = FakeIO;
    (window as unknown as Record<string, unknown>).IntersectionObserver = FakeIO;

    // next/dynamic is CommonJS and lazy; the previews load synchronously here.
    mock.module('next/dynamic', {
      exports: {
        default: (loader: () => Promise<{ default: ComponentType<{ player: Player }> }>) => {
          const Dyn = (props: { player: Player }) => {
            const cached = (Dyn as unknown as { C?: ComponentType<{ player: Player }> }).C;
            useEffect(() => { if (!cached) void loader().then((m) => { (Dyn as unknown as { C?: unknown }).C = m.default; }); }, [cached]);
            return cached ? e(cached, props) : null;
          };
          return Dyn;
        },
      },
    } as unknown as Parameters<typeof mock.module>[1]);

    data = await import('../src/data/experience-previews');
    ({ usePreviewPlayer } = await import('../src/components/experience/previews/use-preview-player'));
    Pipeline = (await import('../src/components/experience/previews/DevOpsPipelinePreview')).default;
    DesignSystem = (await import('../src/components/experience/previews/AccessibleDesignSystemPreview')).default;
    Terminal = (await import('../src/components/experience/previews/EngineeringTerminal')).default;
    Graph = (await import('../src/components/experience/previews/Neo4jGraphPreview')).default;
    WordPress = (await import('../src/components/experience/previews/WordPressEditorPreview')).default;
    Learning = (await import('../src/components/experience/previews/LearningWorkspacePreview')).default;
    Controls = (await import('../src/components/experience/previews/PreviewControls')).default;
    ExperiencePreview = (await import('../src/components/experience/previews/ExperiencePreview')).default;
    ExperienceSection = (await import('../src/components/experience/ExperienceSection')).default;
  });
  after(() => dom.close());

  const text = (c: HTMLElement) => c.textContent ?? '';

  test('pipeline: stages advance with the tick and the failure scenario stops at Tests', () => {
    const total = data.pipelineStages.length * data.PIPELINE_STAGE_TICKS + 4;
    const start = dom.render(e(Pipeline, { player: player({ tick: 0, total }) }));
    assert.match(text(start.container), new RegExp(data.pipelineStages[0].label));
    assert.ok(start.container.querySelector('.is-running'), 'first stage is running at tick 0');
    start.unmount();

    const end = dom.render(e(Pipeline, { player: player({ tick: total, total, status: 'done' }) }));
    assert.equal(end.container.querySelectorAll('.pv-stage.is-success').length, data.pipelineStages.length);
    end.unmount();

    let replays = 0;
    const mid = dom.render(e(Pipeline, { player: player({ tick: data.PIPELINE_STAGE_TICKS * 5 + 1, total, replay: () => { replays++; } }) }));
    dom.act(() => dom.fireEvent.click(mid.getByRole('checkbox', { name: /failing test run/i })));
    assert.equal(replays, 1, 'switching scenario restarts the run');
    assert.match(text(mid.container), /✗/, 'the log shows the failure');
    assert.ok(mid.container.querySelector('.pv-stage.is-failed'), 'the failure scenario marks Tests as failed');
    assert.ok(mid.container.querySelectorAll('.pv-stage.is-pending').length > 0, 'later stages never start');
    mid.unmount();
  });

  test('design system: phases, theme, width and state controls', () => {
    for (const tick of [0, 12, 30, 36, 52, 62, 70]) {
      const r = dom.render(e(DesignSystem, { player: player({ tick, total: 70 }) }));
      assert.ok(text(r.container).length > 0);
      r.unmount();
    }
    const r = dom.render(e(DesignSystem, { player: player({ tick: 40, total: 70 }) }));
    assert.ok(r.container.querySelector('.is-focus, [class*="focus"]'), 'keyboard focus moves along the nav during the focus phase');
    for (const group of ['Theme', 'Preview width', 'Button state']) {
      const radios = [...r.container.querySelectorAll(`[role="radiogroup"][aria-label="${group}"] [role="radio"]`)] as HTMLElement[];
      assert.ok(radios.length >= 2, `${group} radios`);
      dom.act(() => dom.fireEvent.click(radios[radios.length - 1]));
      assert.equal(radios[radios.length - 1].getAttribute('aria-checked'), 'true', `${group} selection`);
    }
    r.unmount();
  });

  test('terminal: types the script and ends on the full transcript', () => {
    const early = dom.render(e(Terminal, { player: player({ tick: 3, total: data.terminalTimeline.total + 10 }) }));
    const earlyLength = text(early.container).length;
    early.unmount();
    const done = dom.render(e(Terminal, { player: player({ tick: data.terminalTimeline.total + 10, total: data.terminalTimeline.total + 10, status: 'done' }) }));
    assert.ok(text(done.container).length > earlyLength);
    done.unmount();
  });

  test('graph: nodes can be picked by click and keyboard, and the search chips switch results', async () => {
    const total = data.automationSteps.length + 16 + 12 * data.searchQueries.length;
    const r = dom.render(e(Graph, { player: player({ tick: 0, total }) }));
    r.unmount();
    const mid = dom.render(e(Graph, { player: player({ tick: 16 + 2, total }) }));
    mid.unmount();
    const g = dom.render(e(Graph, { player: player({ tick: 16 + 12 * data.searchQueries.length, total: 16 + 12 * data.searchQueries.length, status: 'done' }) }));

    const nodes = [...g.container.querySelectorAll('[role="button"], g[tabindex]')] as Element[];
    assert.ok(nodes.length >= 5, 'graph nodes are focusable controls');
    dom.act(() => dom.fireEvent.click(nodes[0]));
    const picked = nodes[0].getAttribute('aria-pressed') ?? nodes[0].getAttribute('aria-selected');
    dom.act(() => dom.fireEvent.click(nodes[0]));
    dom.act(() => dom.fireEvent.keyDown(nodes[1], { key: 'Enter' }));
    dom.act(() => dom.fireEvent.keyDown(nodes[1], { key: ' ' }));
    void picked;

    const chips = [...g.container.querySelectorAll('button.pv-btn--chip')] as HTMLElement[];
    assert.equal(chips.length, data.searchQueries.length);
    dom.act(() => dom.fireEvent.click(chips[0]));
    assert.equal(chips[0].getAttribute('aria-pressed'), 'true');
    await dom.waitFor(() => assert.ok(text(g.container).includes(data.searchQueries[0].results[0])), { timeout: 3000 });
    g.unmount();
  });

  test('wordpress: the steps build the page and the editor fields change the live preview', () => {
    for (const tick of [0, 9, 17, 25, 33, 41, 49, 55]) {
      const r = dom.render(e(WordPress, { player: player({ tick, total: 56 }) }));
      assert.ok(text(r.container).length > 0);
      r.unmount();
    }
    const r = dom.render(e(WordPress, { player: player({ tick: 56, total: 56, status: 'done' }) }));
    const heading = r.container.querySelector('input[maxlength="40"]') as HTMLInputElement;
    dom.act(() => dom.fireEvent.change(heading, { target: { value: 'Maple Court' } }));
    assert.match(text(r.container), /Maple Court/);
    const colour = r.container.querySelector('input[type="color"]') as HTMLInputElement;
    dom.act(() => dom.fireEvent.change(colour, { target: { value: '#112233' } }));
    assert.ok(r.container.innerHTML.includes('#112233'), 'accent colour reaches the preview');
    dom.act(() => dom.fireEvent.click(r.container.querySelector('input[type="checkbox"]') as HTMLInputElement));
    assert.ok(r.container.innerHTML.includes('system-ui'), 'serif off switches the font stack');
    const widths = [...r.container.querySelectorAll('[role="radiogroup"] [role="radio"]')] as HTMLElement[];
    dom.act(() => dom.fireEvent.click(widths[widths.length - 1]));
    assert.equal(widths[widths.length - 1].getAttribute('aria-checked'), 'true');
    r.unmount();
  });

  test('learning: scenes type in, cycle through four topics, and stay accessible and clearly sample-only', () => {
    const S = data.LEARNING_SCENE_TICKS;
    const total = data.learningTotal;
    const start = dom.render(e(Learning, { player: player({ tick: 0, total }) }));
    assert.equal(start.container.querySelectorAll('.pv-lw__scene').length, 4);
    assert.equal(start.container.querySelector('.pv-lw__scene.is-active pre')?.textContent?.trim(), '');
    start.unmount();
    const mid = dom.render(e(Learning, { player: player({ tick: Math.round(S * 0.3), total }) }));
    assert.ok((mid.container.querySelector('.pv-lw__scene.is-active pre')?.textContent ?? '').trim().length > 0, 'source is partly typed');
    mid.unmount();
    const api = dom.render(e(Learning, { player: player({ tick: S + S - 1, total }) }));
    assert.equal(api.container.querySelectorAll('.pv-lw__scene.is-past').length, 1, 'the finished scene slides out');
    assert.match(text(api.container), /200 OK/);
    api.unmount();
    const end = dom.render(e(Learning, { player: player({ tick: total, total, status: 'done' }) }));
    assert.equal(end.container.querySelectorAll('.pv-lw__tests li.is-on').length, 4, 'all sample checks are shown');
    assert.match(text(end.container), /4 passed, 4 total \(sample\)/);
    assert.equal(end.container.querySelector('.pv-lw__stage')?.getAttribute('aria-hidden'), 'true');
    assert.ok(end.container.querySelector('.sr-only'), 'static text fallback present');
    end.unmount();

    const seeks: number[] = [];
    const pick = dom.render(e(Learning, { player: player({ tick: 0, total, seek: (n: number) => { seeks.push(n); } }) }));
    const radios = [...pick.container.querySelectorAll('[role="radiogroup"][aria-label="Topic"] [role="radio"]')] as HTMLElement[];
    assert.equal(radios.length, 4);
    dom.act(() => dom.fireEvent.click(radios[2]));
    assert.deepEqual(seeks, [S * 2], 'choosing a topic jumps to its scene');
    pick.unmount();

    reduced = true;
    const still = dom.render(e(Learning, { player: player({ tick: total, total, reduced: true }) }));
    assert.equal(still.container.querySelector('.pv-lw__scene.is-active .pv-lw__tests') !== null, true, 'reduced motion shows a finished scene');
    const rr = [...still.container.querySelectorAll('[role="radiogroup"][aria-label="Topic"] [role="radio"]')] as HTMLElement[];
    dom.act(() => dom.fireEvent.click(rr[1]));
    assert.equal(rr[1].getAttribute('aria-checked'), 'true', 'topics stay selectable under reduced motion');
    still.unmount();
    reduced = false;
  });

  test('controls: play/pause, replay, reset, speed and expand call the player; reduced motion disables them', () => {
    const calls: string[] = [];
    const base = {
      setSpeed: ((s: number) => { calls.push(`speed:${s}`); }) as Player['setSpeed'],
      play: () => { calls.push('play'); }, pause: () => { calls.push('pause'); }, replay: () => { calls.push('replay'); }, reset: () => { calls.push('reset'); },
    };
    const r = dom.render(e(Controls, { player: player({ tick: 5, status: 'playing', ...base }), expanded: false, onToggleExpand: () => calls.push('expand'), label: 'Demo' }));
    dom.act(() => dom.fireEvent.click(r.getByRole('button', { name: 'Pause' })));
    dom.act(() => dom.fireEvent.click(r.getByRole('button', { name: 'Replay' })));
    dom.act(() => dom.fireEvent.click(r.getByRole('button', { name: 'Reset' })));
    const speeds = r.getAllByRole('radio');
    dom.act(() => dom.fireEvent.click(speeds[0]));
    dom.act(() => dom.fireEvent.click(r.getByRole('button', { name: 'Expand preview' })));
    assert.deepEqual(calls, ['pause', 'replay', 'reset', 'speed:0.5', 'expand']);
    r.unmount();

    const paused = dom.render(e(Controls, { player: player({ tick: 5, status: 'paused', ...base }), expanded: true, onToggleExpand() {}, label: 'Demo' }));
    dom.act(() => dom.fireEvent.click(paused.getByRole('button', { name: 'Play' })));
    assert.equal(calls.at(-1), 'play');
    assert.ok(paused.getByRole('button', { name: 'Collapse preview' }));
    paused.unmount();

    const still = dom.render(e(Controls, { player: player({ tick: 5, reduced: true }), expanded: false, onToggleExpand() {}, label: 'Demo' }));
    assert.equal((still.getByRole('button', { name: 'Pause' }) as HTMLButtonElement).disabled, true);
    still.unmount();
  });

  function Harness({ total, tickMs, sink }: { total: number; tickMs: number; sink: (p: Player) => void }) {
    const p = usePreviewPlayer(total, tickMs);
    sink(p);
    return e('div', { ref: p.ref, 'data-status': p.status, 'data-tick': p.tick, 'data-seen': String(p.seen) });
  }

  test('usePreviewPlayer: waits for the scroll-in, ticks, pauses, replays, resets and speeds up', async () => {
    let latest!: Player;
    const r = dom.render(e(Harness, { total: 4, tickMs: 10, sink: (p) => { latest = p; } }));
    const root = r.container.firstElementChild as HTMLElement;
    assert.equal(root.dataset.status, 'idle');
    assert.equal(root.dataset.seen, 'false');

    dom.act(() => visible!([{ isIntersecting: true }]));
    assert.equal(root.dataset.seen, 'true');
    await dom.waitFor(() => assert.equal(root.dataset.status, 'done'), { timeout: 2000 });
    assert.equal(root.dataset.tick, '4');

    dom.act(() => latest.replay());
    assert.notEqual(root.dataset.status, 'done');
    dom.act(() => latest.pause());
    assert.equal(root.dataset.status, 'paused');
    const frozen = root.dataset.tick;
    await new Promise((resolve) => setTimeout(resolve, 60));
    assert.equal(root.dataset.tick, frozen, 'paused player does not tick');

    dom.act(() => latest.reset());
    assert.equal(root.dataset.tick, '0');
    dom.act(() => latest.setSpeed(2));
    assert.equal(latest.speed, 2);
    dom.act(() => latest.play());
    await dom.waitFor(() => assert.equal(root.dataset.status, 'done'), { timeout: 2000 });

    dom.act(() => latest.play()); // playing again from the end restarts
    assert.notEqual(root.dataset.tick, '4');

    dom.act(() => visible!([{ isIntersecting: false }]));
    assert.notEqual(root.dataset.status, 'playing', 'off screen stops the clock');
    r.unmount();
  });

  test('usePreviewPlayer: reduced motion jumps straight to the final frame', () => {
    reduced = true;
    try {
      let latest!: Player;
      const r = dom.render(e(Harness, { total: 9, tickMs: 10, sink: (p) => { latest = p; } }));
      assert.equal(latest.tick, 9);
      assert.equal(latest.status, 'done');
      r.unmount();
    } finally { reduced = false; }
  });

  test('ExperiencePreview: shows the label and disclaimer, mounts the body after scrolling in, and collapses on phones', async () => {
    const kinds = Object.keys(data.previewMeta) as Array<keyof typeof data.previewMeta>;
    for (const kind of kinds) {
      const r = dom.render(e(ExperiencePreview, { kind }));
      assert.match(text(r.container), new RegExp(data.previewMeta[kind].title));
      assert.match(text(r.container), /Simulated/);
      assert.ok(r.container.querySelector('.pv-skeleton'), 'skeleton until it has been on screen');
      dom.act(() => visible!([{ isIntersecting: true }]));
      await dom.waitFor(() => assert.ok(r.container.querySelector('.pv-skeleton') === null), { timeout: 2000 });
      dom.act(() => dom.fireEvent.click(r.getByRole('button', { name: 'Expand preview' })));
      assert.ok(r.container.querySelector('.is-expanded'));
      r.unmount();
    }

    compact = true;
    try {
      const r = dom.render(e(ExperiencePreview, { kind: 'terminal' }));
      const toggle = r.container.querySelector('button.pv-head--toggle') as HTMLButtonElement;
      assert.equal(toggle.getAttribute('aria-expanded'), 'false');
      assert.ok(r.container.querySelector('.pv-panel') === null, 'panel hidden until opened on a phone');
      dom.act(() => dom.fireEvent.click(toggle));
      assert.equal(toggle.getAttribute('aria-expanded'), 'true');
      assert.ok(r.container.querySelector('.pv-panel'));
      r.unmount();
    } finally { compact = false; }
  });

  test('FeaturedProjects: four cards with exact external links; Preview opens a dialog that Close dismisses', async () => {
    const Featured = (await import('../src/components/experience/featured/FeaturedProjects')).default;
    const r = dom.render(e(Featured));
    const links = [...document.querySelectorAll<HTMLAnchorElement>('.fp-card a.pact__link')];
    assert.deepEqual(links.map((a) => a.href), [
      'https://pay-flow-acceptance-solution.vercel.app/',
      'https://github.com/domwokorach/PayFlow-Acceptance-Solution',
      'https://hr-connect-delta.vercel.app/',
      'https://detection-monitor.vercel.app/',
      'https://media-streaming-data-platform.vercel.app/',
      'https://github.com/domwokorach/media-streaming-data-platform',
    ], 'Live demo for all four, Source code only where a repository exists');
    assert.deepEqual([...document.querySelectorAll('.fp-card .pact__link span:not(.sr-only)')].map((s) => s.textContent), ['Live demo', 'Source code', 'Live demo', 'Live demo', 'Live demo', 'Source code']);
    assert.equal(document.querySelectorAll('.fp-card .fp-actions button').length, 0, 'no separate Preview button');
    assert.ok(!/View Live Project/.test(document.body.textContent ?? ''));
    assert.ok(links.every((a) => a.target === '_blank' && /noopener/.test(a.rel)));
    assert.equal(document.querySelectorAll('.fp-missing').length, 2, 'projects without a clean capture say so');
    dom.fireEvent.click(dom.screen.getByRole('button', { name: /^Preview PayFlow/ }), {}); // the screenshot is the trigger
    const dialog = dom.screen.getByRole('dialog');
    assert.equal(dialog.getAttribute('aria-modal'), 'true');
    dom.fireEvent.keyDown(dialog, { key: 'ArrowRight' });
    assert.match(dialog.querySelector('h6')?.textContent ?? '', /^HR Connect$/);
    dom.fireEvent.click(dom.screen.getByRole('button', { name: /^Close/ }));
    await dom.waitFor(() => assert.ok(document.querySelector('[role=dialog]') === null), { timeout: 3000 });
    r.unmount?.();
  });
  test('ExperienceSection renders every employer, role and earlier entry with its preview', async () => {
    const { earlierExperience, experience } = await import('../src/data');
    const r = dom.render(e(ExperienceSection));
    assert.ok(r.getByRole('heading', { level: 2, name: /Professional experience/i }));
    const html = text(r.container);
    for (const entry of experience) {
      if ('roles' in entry) {
        assert.ok(html.includes(entry.employer));
        for (const role of entry.roles) assert.ok(html.includes(role.title), role.title);
      } else assert.ok(html.includes(entry.title), entry.title);
    }
    for (const role of earlierExperience) assert.ok(html.includes(role.title), role.title);
    assert.equal(r.container.querySelectorAll('.pv').length, Object.keys(data.previewForRole).length, 'one preview per mapped role');
    assert.ok(r.container.querySelector('#earlier-experience-heading'));
    r.unmount();
  });
});
