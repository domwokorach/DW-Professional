// The avatar's per-frame systems (pointer, gaze, blink, lip sync, body animation) driven with hand-built frames
// against a small real three.js skeleton, so the rotation and morph maths runs for real without a canvas.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, mock, test } from 'node:test';
import * as THREE from 'three';
import { setupDom, stubFetch } from './helpers/dom';
import { ARKIT, VISEMES } from '../src/components/hero/avatar/config';
import { inspectAvatar, type Capabilities } from '../src/components/hero/avatar/capabilities';
import { MorphMixer, type FrameContext } from '../src/components/hero/avatar/motion';

/** Hips → spine → chest → neck → head (+ eyes) and both arms, with real offsets so aiming has something to do. */
function skeleton(opts: { arms?: boolean; neck?: boolean; eyes?: boolean } = {}) {
  const { arms = true, neck = true, eyes = true } = opts;
  const bone = (name: string, x = 0, y = 0, z = 0) => {
    const b = new THREE.Bone();
    b.name = name;
    b.position.set(x, y, z);
    return b;
  };
  const root = new THREE.Group();
  const hips = bone('Hips');
  const spine = bone('Spine', 0, 0.1, 0);
  const chest = bone('Spine2', 0, 0.2, 0);
  const head = bone('Head', 0, 0.2, 0);
  root.add(hips); hips.add(spine); spine.add(chest);
  if (neck) { const n = bone('Neck', 0, 0.1, 0); chest.add(n); n.add(head); } else chest.add(head);
  if (eyes) { head.add(bone('LeftEye', 0.03, 0.05, 0.08), bone('RightEye', -0.03, 0.05, 0.08)); }
  if (arms) {
    for (const [side, sign] of [['Left', 1], ['Right', -1]] as const) {
      const upper = bone(`${side}Arm`, 0.15 * sign, 0.15, 0);
      const fore = bone(`${side}ForeArm`, 0.3 * sign, 0, 0);
      const hand = bone(`${side}Hand`, 0.25 * sign, 0, 0);
      chest.add(upper); upper.add(fore); fore.add(hand);
    }
  }
  root.updateMatrixWorld(true);
  return root;
}

function meshWith(morphs: string[]) {
  return Object.assign(new THREE.Mesh(), {
    morphTargetDictionary: Object.fromEntries(morphs.map((n, i) => [n, i])),
    morphTargetInfluences: morphs.map(() => 0),
  });
}

function rig(morphs: string[], opts: Parameters<typeof skeleton>[0] = {}, clips: THREE.AnimationClip[] = []) {
  const root = skeleton(opts);
  const mesh = meshWith(morphs);
  root.add(mesh);
  const caps = inspectAvatar(root, clips);
  return { root, mesh, caps };
}

function frame(caps: Capabilities, over: Partial<FrameContext> = {}): FrameContext {
  return { dt: 1 / 60, time: 1, caps, morphs: new MorphMixer(caps), reducedMotion: false, speaking: false, energy: 0, ...over };
}

const influence = (mesh: THREE.Mesh, name: string) => mesh.morphTargetInfluences![mesh.morphTargetDictionary![name]];
const flush = (f: FrameContext) => (f.morphs as MorphMixer).write();

describe('avatar systems', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let usePointerTracking: typeof import('../src/components/hero/avatar/hooks/usePointerTracking').usePointerTracking;
  let useGaze: typeof import('../src/components/hero/avatar/hooks/useGaze').useGaze;
  let useBlink: typeof import('../src/components/hero/avatar/hooks/useBlink').useBlink;
  let useLipSync: typeof import('../src/components/hero/avatar/hooks/useLipSync').useLipSync;
  let useAvatarAnimations: typeof import('../src/components/hero/avatar/hooks/useAvatarAnimations').useAvatarAnimations;
  let canHover = true;

  before(async () => {
    dom = await setupDom();
    (window as unknown as Record<string, unknown>).matchMedia = (query: string) => ({
      matches: /any-hover/.test(query) ? canHover : false, media: query, onchange: null,
      addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false,
    });
    Object.assign(window, { innerWidth: 1000, innerHeight: 800 });
    ({ usePointerTracking } = await import('../src/components/hero/avatar/hooks/usePointerTracking'));
    ({ useGaze } = await import('../src/components/hero/avatar/hooks/useGaze'));
    ({ useBlink } = await import('../src/components/hero/avatar/hooks/useBlink'));
    ({ useLipSync } = await import('../src/components/hero/avatar/hooks/useLipSync'));
    ({ useAvatarAnimations } = await import('../src/components/hero/avatar/hooks/useAvatarAnimations'));
  });
  after(() => dom.close());
  afterEach(() => { canHover = true; });

  const pointerEvent = (type: string, init: Record<string, unknown> = {}) => {
    const ev = new window.Event(type, { bubbles: true }) as Event & Record<string, unknown>;
    return Object.assign(ev, { pointerType: 'mouse', clientX: 0, clientY: 0, relatedTarget: null, ...init });
  };

  test('usePointerTracking normalises the mouse to the viewport and resets when it leaves', () => {
    const { result } = dom.renderHook(() => usePointerTracking(true));
    assert.equal(result.current.current, null);

    dom.act(() => { window.dispatchEvent(pointerEvent('pointermove', { clientX: 1000, clientY: 0 })); });
    assert.deepEqual(result.current.current, { x: 1, y: 1 });
    dom.act(() => { window.dispatchEvent(pointerEvent('pointermove', { clientX: 500, clientY: 400 })); });
    assert.deepEqual(result.current.current, { x: 0, y: 0 });
    dom.act(() => { window.dispatchEvent(pointerEvent('pointermove', { clientX: 5000, clientY: 5000 })); });
    assert.deepEqual(result.current.current, { x: 1, y: -1 }, 'clamped to the viewport');

    dom.act(() => { window.dispatchEvent(pointerEvent('pointermove', { pointerType: 'touch', clientX: 0, clientY: 0 })); });
    assert.deepEqual(result.current.current, { x: 1, y: -1 }, 'touch is ignored');

    dom.act(() => { document.dispatchEvent(pointerEvent('pointerout', { relatedTarget: document.body })); });
    assert.notEqual(result.current.current, null, 'moving between elements keeps tracking');
    dom.act(() => { document.dispatchEvent(pointerEvent('pointerout')); });
    assert.equal(result.current.current, null, 'leaving the window resets');

    dom.act(() => { window.dispatchEvent(pointerEvent('pointermove', { clientX: 100, clientY: 100 })); });
    dom.act(() => { document.documentElement.dispatchEvent(pointerEvent('pointerleave')); });
    assert.equal(result.current.current, null);
    dom.act(() => { window.dispatchEvent(pointerEvent('pointermove', { clientX: 100, clientY: 100 })); });
    dom.act(() => { window.dispatchEvent(new window.Event('blur')); });
    assert.equal(result.current.current, null, 'losing focus resets');
  });

  test('usePointerTracking is off when disabled, on touch-only devices, and after unmount', () => {
    const disabled = dom.renderHook(() => usePointerTracking(false));
    dom.act(() => { window.dispatchEvent(pointerEvent('pointermove', { clientX: 10, clientY: 10 })); });
    assert.equal(disabled.result.current.current, null);
    disabled.unmount();

    canHover = false;
    const touch = dom.renderHook(() => usePointerTracking(true));
    dom.act(() => { window.dispatchEvent(pointerEvent('pointermove', { clientX: 10, clientY: 10 })); });
    assert.equal(touch.result.current.current, null);
    touch.unmount();

    canHover = true;
    const live = dom.renderHook(() => usePointerTracking(true));
    live.unmount();
    dom.act(() => { window.dispatchEvent(pointerEvent('pointermove', { clientX: 10, clientY: 10 })); });
    assert.equal(live.result.current.current, null, 'listeners are removed on unmount');
  });

  test('useGaze turns the head and eye bones towards the pointer within the limits, and settles back without it', () => {
    const { caps } = rig([]);
    const pointer = { current: { x: 1, y: 1 } as { x: number; y: number } | null };
    const { result } = dom.renderHook(() => useGaze(pointer));
    const headBefore = caps.bones.head!.quaternion.clone();
    const eyeBefore = caps.bones.eyeL!.quaternion.clone();
    for (let i = 0; i < 120; i++) result.current.update(frame(caps, { time: i / 60 }));
    assert.ok(!caps.bones.head!.quaternion.equals(headBefore), 'head moved');
    assert.ok(!caps.bones.eyeL!.quaternion.equals(eyeBefore), 'eyes moved');
    assert.ok(result.current.eyePitch > 0, 'looking up');
    assert.ok(result.current.eyePitch <= 8 * Math.PI / 180 + 1e-6, 'within the eye pitch limit');

    pointer.current = null;
    for (let i = 0; i < 600; i++) result.current.update(frame(caps, { time: 3 + i / 60, reducedMotion: true }));
    assert.ok(Math.abs(result.current.eyePitch) < 1e-3, 'springs back to neutral');
  });

  test('useGaze drives eyeLook morphs when the model has no eye bones, and folds the neck into the head without a neck bone', () => {
    const looks = ARKIT.filter((n) => n.startsWith('eyeLook'));
    const { caps, mesh } = rig([...looks], { eyes: false, neck: false });
    assert.equal(caps.eyes, 'morphs');
    const pointer = { current: { x: 1, y: -1 } as { x: number; y: number } | null };
    const { result } = dom.renderHook(() => useGaze(pointer));
    let f = frame(caps);
    for (let i = 0; i < 90; i++) { f = frame(caps, { time: i / 60, energy: 0.6, speaking: true }); result.current.update(f); }
    flush(f);
    assert.ok(influence(mesh, 'eyeLookOutLeft') > 0 && influence(mesh, 'eyeLookInRight') > 0, 'screen right: his left eye out, right eye in');
    assert.equal(influence(mesh, 'eyeLookInLeft'), 0);
    assert.ok(influence(mesh, 'eyeLookDownLeft') > 0 && influence(mesh, 'eyeLookUpLeft') === 0);

    pointer.current = { x: -1, y: 1 };
    for (let i = 0; i < 90; i++) { f = frame(caps, { time: 2 + i / 60 }); result.current.update(f); }
    flush(f);
    assert.ok(influence(mesh, 'eyeLookInLeft') > 0 && influence(mesh, 'eyeLookOutRight') > 0);
    assert.ok(influence(mesh, 'eyeLookUpRight') > 0);
  });

  test('useBlink closes both lids over a blink, droops them when looking down, and does nothing without blink morphs', () => {
    const { caps, mesh } = rig(['eyeBlinkLeft', 'eyeBlinkRight']);
    const random = mock.method(Math, 'random', () => 0.5);
    try {
      const { result } = dom.renderHook(() => useBlink());
      const at = (time: number, pitch = 0) => { const f = frame(caps, { time }); result.current.update(f, pitch); flush(f); return influence(mesh, 'eyeBlinkLeft'); };
      assert.equal(at(0.5), 0, 'eyes open before the first blink');
      at(1.6); // a blink starts
      assert.ok(Math.abs(at(1.6 + 0.07) - 1) < 1e-6, 'fully closed at the bottom of the blink');
      assert.ok(at(1.6 + 0.135) > 0 && at(1.6 + 0.135) < 1, 'reopening');
      assert.equal(at(1.6 + 0.3), 0, 'open again');
      assert.ok(at(2, -8 * Math.PI / 180) > 0.19, 'lids drop when the eyes look down');
      assert.equal(influence(mesh, 'eyeBlinkRight'), influence(mesh, 'eyeBlinkLeft'));
    } finally { random.mock.restore(); }

    const doubles = mock.method(Math, 'random', () => 0.05); // double blink, and a long stare afterwards
    try {
      const { result } = dom.renderHook(() => useBlink());
      const at = (time: number) => { const f = frame(caps, { time }); result.current.update(f, 0); flush(f); return influence(mesh, 'eyeBlinkLeft'); };
      at(1.6);
      assert.ok(at(1.6 + 0.26 + 0.07) > 0.9, 'a second blink follows the first');
    } finally { doubles.mock.restore(); }

    const bare = rig([]);
    const { result } = dom.renderHook(() => useBlink());
    const f = frame(bare.caps, { time: 5 });
    result.current.update(f, 0);
    flush(f);
    assert.equal(bare.mesh.morphTargetInfluences!.length, 0);
  });

  /** Audio element stand-in whose state the test controls. */
  const fakeAudio = () => {
    const a = {
      paused: true, ended: false, currentTime: 0, plays: 0,
      play() { a.plays++; a.paused = false; return Promise.resolve(); },
      pause() { a.paused = true; },
    };
    return a;
  };

  const cues = { mouthCues: [{ start: 0, end: 0.5, value: 'A' }, { start: 0.5, end: 1, value: 'D' }, { start: 1, end: 1.5, value: 'X' }] };

  test('useLipSync maps Rhubarb cues to visemes while the audio plays, and falls back to loudness without a timeline', async () => {
    const { caps, mesh } = rig([...VISEMES, 'mouthSmileLeft', 'mouthSmileRight', 'browInnerUp']);
    assert.equal(caps.lipSync, 'visemes');
    const net = stubFetch(() => new Response(JSON.stringify(cues)));
    try {
      const { result, unmount } = dom.renderHook(() => useLipSync('/avatar/intro.json'));
      const audio = fakeAudio();
      (result.current.audioRef as { current: unknown }).current = audio;
      await dom.waitFor(() => assert.equal(net.calls.length, 1));
      await new Promise((r) => setTimeout(r, 10));
      const { lipSync } = result.current;

      assert.equal(lipSync.speaking, false);
      const run = (time: number, over: Partial<FrameContext> = {}) => { const f = frame(caps, { time, speaking: true, energy: 0.8, ...over }); for (let i = 0; i < 40; i++) lipSync.update(f); flush(f); };

      audio.paused = false; audio.currentTime = 0.2;
      assert.equal(lipSync.speaking, true);
      run(1);
      assert.ok(influence(mesh, 'viseme_PP') > 0.5, 'A → PP');
      audio.currentTime = 0.7; run(2);
      assert.ok(influence(mesh, 'viseme_aa') > 0.5, 'D → aa');
      audio.currentTime = 0.1; run(3); // seeking backwards
      assert.ok(influence(mesh, 'viseme_PP') > 0.3);
      audio.currentTime = 1.2; run(4);
      assert.ok(influence(mesh, 'viseme_sil') > 0.5, 'X → silence');
      assert.ok(influence(mesh, 'mouthSmileLeft') > 0, 'light smile layered on top');

      lipSync.start();
      assert.equal(audio.currentTime, 0);
      lipSync.stop();
      assert.equal(audio.paused, true);
      assert.equal(result.current.speaking, false);
      dom.act(() => result.current.audioEvents.onPlay());
      assert.equal(result.current.speaking, true);
      dom.act(() => result.current.audioEvents.onPause());
      dom.act(() => result.current.audioEvents.onPlay());
      dom.act(() => result.current.audioEvents.onEnded());
      assert.equal(result.current.speaking, false);

      lipSync.setCues(null);
      audio.paused = false; audio.currentTime = 0.2;
      run(5, { energy: 1 });
      assert.ok(influence(mesh, 'viseme_aa') > 0.3, 'loudness-driven open vowel with no cues');
      unmount();
    } finally { net.restore(); }
  });

  test('useLipSync ARKit and jaw-only rigs follow the cues, and a failed cue download is tolerated', async () => {
    const arkit = rig(['jawOpen', 'mouthFunnel', 'mouthPucker', 'mouthSmileLeft', 'mouthLowerDownLeft', 'mouthStretchLeft', 'mouthUpperUpLeft', 'mouthClose', 'mouthPressLeft']);
    assert.equal(arkit.caps.lipSync, 'arkit');
    const jaw = rig(['jawOpen']);
    assert.equal(jaw.caps.lipSync, 'jaw');

    for (const failing of [() => new Response('nope', { status: 500 }), () => { throw new Error('offline'); }, () => new Response('{}')]) {
      const net = stubFetch(failing);
      const { result, unmount } = dom.renderHook(() => useLipSync('/x.json'));
      await new Promise((r) => setTimeout(r, 10));
      const audio = fakeAudio(); audio.paused = false;
      (result.current.audioRef as { current: unknown }).current = audio;
      const f = frame(arkit.caps, { speaking: true, energy: 0.9, time: 2 });
      for (let i = 0; i < 40; i++) result.current.lipSync.update(f);
      flush(f);
      assert.ok(influence(arkit.mesh, 'jawOpen') > 0, 'falls back to loudness-driven shapes');
      unmount();
      net.restore();
    }

    const net = stubFetch(() => new Response(JSON.stringify(cues)));
    try {
      const withCues = dom.renderHook(() => useLipSync('/ok.json'));
      await dom.waitFor(() => assert.equal(net.calls.length, 1));
      await new Promise((r) => setTimeout(r, 10));
      const audio = fakeAudio(); audio.paused = false; audio.currentTime = 0.7;
      (withCues.result.current.audioRef as { current: unknown }).current = audio;
      const a = frame(arkit.caps, { speaking: true, energy: 0.5 });
      for (let i = 0; i < 60; i++) withCues.result.current.lipSync.update(a);
      flush(a);
      assert.ok(influence(arkit.mesh, 'jawOpen') > 0.3, 'D → wide open');

      let j = frame(jaw.caps);
      for (let i = 0; i < 60; i++) { j = frame(jaw.caps, { speaking: true, energy: 0.5 }); withCues.result.current.lipSync.update(j); }
      flush(j);
      assert.ok(Math.abs(influence(jaw.mesh, 'jawOpen') - 0.55) < 0.02, 'jaw-only rig uses the jaw table');
      withCues.unmount();
    } finally { net.restore(); }
  });

  test('useLipSync analyses the voice when an AudioContext exists, and still works without one', () => {
    const { caps } = rig(['jawOpen']);
    const g = globalThis as Record<string, unknown>;
    let closed = 0; let resumed = 0;
    g.AudioContext = class {
      destination = {};
      createMediaElementSource() { return { connect: (n: unknown) => n }; }
      createAnalyser() { return { fftSize: 0, connect: () => ({}), getFloatTimeDomainData: (b: Float32Array) => b.fill(0.2) }; }
      async resume() { resumed++; }
      async close() { closed++; }
    };
    try {
      const { result, unmount } = dom.renderHook(() => useLipSync());
      const audio = fakeAudio();
      (result.current.audioRef as { current: unknown }).current = audio;
      assert.equal(result.current.lipSync.updateEnergy(1 / 60), 0, 'silent while not playing');
      result.current.lipSync.start();
      result.current.lipSync.start(); // the context is created once
      assert.equal(resumed, 2);
      let level = 0;
      for (let i = 0; i < 60; i++) level = result.current.lipSync.updateEnergy(1 / 60);
      assert.ok(level > 0.9, `loud voice reads as loud (${level})`);
      unmount();
      assert.equal(closed, 1);
      assert.equal(audio.paused, true, 'unmounting stops the audio');
      void caps;
    } finally { delete g.AudioContext; }

    // No Web Audio: the throw is swallowed and a flat level is used while speaking.
    const quiet = dom.renderHook(() => useLipSync());
    const audio = fakeAudio();
    (quiet.result.current.audioRef as { current: unknown }).current = audio;
    quiet.result.current.lipSync.start();
    assert.equal(audio.plays, 1);
    let level = 0;
    for (let i = 0; i < 120; i++) level = quiet.result.current.lipSync.updateEnergy(1 / 60);
    assert.ok(Math.abs(level - 0.35) < 0.02);
    // No audio element attached: start is a no-op.
    const detached = dom.renderHook(() => useLipSync());
    assert.doesNotThrow(() => detached.result.current.lipSync.start());
    quiet.unmount(); detached.unmount();
  });

  test('useAvatarAnimations lowers the arms procedurally and gestures while speaking, resetting to rest every frame', () => {
    const { root, caps } = rig([]);
    const upper = caps.bones.armL!;
    const handBefore = caps.bones.handL!.getWorldPosition(new THREE.Vector3());
    const { result, unmount } = dom.renderHook(() => useAvatarAnimations(root, caps));
    const handRelaxed = caps.bones.handL!.getWorldPosition(new THREE.Vector3());
    assert.ok(handRelaxed.y < handBefore.y - 0.05, 'arms are lowered out of the T-pose');

    const resting = upper.quaternion.clone();
    const random = mock.method(Math, 'random', () => 0.1);
    try {
      for (let i = 0; i < 120; i++) result.current.update(frame(caps, { time: i / 30, dt: 1 / 30, speaking: true, energy: 0.9 }));
      const gesturing = upper.quaternion.clone();
      assert.ok(!gesturing.equals(resting), 'the upper arm swings when speaking');
      for (let i = 0; i < 300; i++) result.current.update(frame(caps, { time: 10 + i / 30, dt: 1 / 30 }));
      assert.ok(upper.quaternion.angleTo(resting) < 0.02, 'and relaxes again afterwards');
      result.current.update(frame(caps, { time: 30, speaking: true, energy: 0.05, reducedMotion: true }));
    } finally { random.mock.restore(); }
    unmount();
  });

  test('useAvatarAnimations skips arms the model lacks', () => {
    const { root, caps } = rig([], { arms: false });
    const { result, unmount } = dom.renderHook(() => useAvatarAnimations(root, caps));
    assert.doesNotThrow(() => result.current.update(frame(caps, { speaking: true, energy: 1 })));
    unmount();
  });

  test('useAvatarAnimations plays the idle clip and cross-fades to a talking clip and back', () => {
    const clip = (name: string) => new THREE.AnimationClip(name, 2, []);
    const { root, caps } = rig([], {}, [clip('Idle'), clip('Talking_A'), clip('Talking_B')]);
    assert.ok(caps.idleClip && caps.talkingClips.length === 2);
    const { result, unmount } = dom.renderHook(() => useAvatarAnimations(root, caps));
    const step = (over: Partial<FrameContext>) => result.current.update(frame(caps, { dt: 0.1, ...over }));
    step({}); // idle
    step({ speaking: true }); // fades to a talking clip
    for (let i = 0; i < 40; i++) step({ speaking: true }); // long enough to pick another one
    for (let i = 0; i < 20; i++) step({ speaking: false }); // and back to idle
    unmount();

    const only = rig([], {}, [clip('Idle')]);
    const solo = dom.renderHook(() => useAvatarAnimations(only.root, only.caps));
    assert.doesNotThrow(() => solo.result.current.update(frame(only.caps, { speaking: true })), 'no talking clips: stays on idle');
    solo.unmount();
  });
});
