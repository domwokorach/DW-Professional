import assert from 'node:assert/strict';
import test, { mock } from 'node:test';
import * as THREE from 'three';
import { ARKIT, BONES, INTRO_SCRIPT, LIMITS, RHUBARB_TO_ARKIT, RHUBARB_TO_JAW, RHUBARB_TO_VISEME, VISEMES } from '../src/components/hero/avatar/config';
import { inspectAvatar, normalise, reportCapabilities, type Capabilities } from '../src/components/hero/avatar/capabilities';
import { MorphMixer, clamp, follow, rand, rotateWorld, spring, turn } from '../src/components/hero/avatar/motion';

/** A skinned-model stand-in: only what inspectAvatar reads (traverse, isBone, isMesh, morph dictionaries). */
function fakeModel(boneNames: string[], morphNames: string[]) {
  const nodes: unknown[] = boneNames.map((name) => Object.assign(new THREE.Bone(), { name }));
  const mesh = Object.assign(new THREE.Mesh(), {
    morphTargetDictionary: Object.fromEntries(morphNames.map((n, i) => [n, i])),
    morphTargetInfluences: morphNames.map(() => 0),
  });
  nodes.push(mesh);
  return { root: { traverse: (fn: (o: unknown) => void) => nodes.forEach(fn) } as unknown as THREE.Object3D, mesh };
}

const clip = (name: string) => new THREE.AnimationClip(name, 1, []);

test('config: script, shape tables and limits are consistent', () => {
  assert.match(INTRO_SCRIPT, /Software Engineer/);
  assert.equal(ARKIT.length, 52);
  assert.equal(new Set(ARKIT).size, 52);
  assert.equal(VISEMES.length, 15);
  const shapes = Object.keys(RHUBARB_TO_VISEME).sort();
  assert.deepEqual(Object.keys(RHUBARB_TO_ARKIT).sort(), shapes);
  assert.deepEqual(Object.keys(RHUBARB_TO_JAW).sort(), shapes);
  for (const weights of Object.values(RHUBARB_TO_ARKIT)) {
    for (const [name, w] of Object.entries(weights)) {
      assert.ok((ARKIT as readonly string[]).includes(name), `${name} is an ARKit shape`);
      assert.ok(w! > 0 && w! <= 1);
    }
  }
  for (const viseme of Object.values(RHUBARB_TO_VISEME)) assert.ok((VISEMES as readonly string[]).includes(viseme));
  assert.ok(LIMITS.eyeYaw > LIMITS.headYaw && LIMITS.headYaw > LIMITS.neckYaw, 'eyes move most, then head, then neck');
  assert.ok(Object.keys(BONES).length >= 12);
});

test('normalise drops case, separators and the mixamorig prefix', () => {
  assert.equal(normalise('mixamorig:Left_Eye'), 'lefteye');
  assert.equal(normalise('mixamorig_Head'), 'head');
  assert.equal(normalise('Eye_L'), 'eyel');
});

test('inspectAvatar finds a full viseme rig through name variants and aliases', () => {
  const { root } = fakeModel(
    ['mixamorig:Head', 'mixamorig:Neck', 'mixamorig:LeftEye', 'mixamorig:RightEye', 'Hand_R'],
    [...VISEMES, 'eyeBlinkLeft', 'Blink_Right', 'eyeLookUpLeft', 'jawOpen'],
  );
  const caps = inspectAvatar(root, [clip('Idle'), clip('Talking_1'), clip('Talking_2'), clip('Wave')]);
  assert.equal(caps.eyes, 'bones');
  assert.equal(caps.blink, true, 'Blink_Right is an alias of eyeBlinkRight');
  assert.equal(caps.lipSync, 'visemes');
  assert.ok(caps.bones.head && caps.bones.neck && caps.bones.handR);
  assert.equal(caps.bones.armL, undefined);
  assert.equal(caps.idleClip?.name, 'Idle');
  assert.equal(caps.talkingClips.length, 2);
  assert.equal(caps.morphs.get('viseme_aa')?.[0].index, VISEMES.indexOf('viseme_aa'));
});

test('inspectAvatar falls back to ARKit mouth shapes, then jaw only, then nothing', () => {
  const arkit = inspectAvatar(fakeModel([], ['jawOpen', 'mouthFunnel', 'mouthPucker', 'mouthSmileLeft']).root, []);
  assert.equal(arkit.lipSync, 'arkit');
  assert.equal(arkit.eyes, null);
  assert.equal(arkit.blink, false);
  assert.equal(arkit.idleClip, undefined);

  assert.equal(inspectAvatar(fakeModel([], ['jawOpen', 'mouthFunnel']).root, []).lipSync, 'jaw');
  assert.equal(inspectAvatar(fakeModel([], ['browInnerUp']).root, []).lipSync, null);
});

test('inspectAvatar drives the eyes from eyeLook morphs when there are no eye bones', () => {
  const looks = ARKIT.filter((n) => n.startsWith('eyeLook'));
  const caps = inspectAvatar(fakeModel(['Head'], [...looks]).root, []);
  assert.equal(caps.eyes, 'morphs');
});

test('inspectAvatar matches _L/_R morph names and shares a name across meshes', () => {
  const a = fakeModel([], ['eyeBlinkL', 'eyeBlinkR']);
  const caps = inspectAvatar(a.root, []);
  assert.equal(caps.blink, true);
  const twoMeshes = (() => {
    const m1 = Object.assign(new THREE.Mesh(), { morphTargetDictionary: { jawOpen: 0 }, morphTargetInfluences: [0] });
    const m2 = Object.assign(new THREE.Mesh(), { morphTargetDictionary: { jawOpen: 0 }, morphTargetInfluences: [0] });
    return inspectAvatar({ traverse: (fn: (o: unknown) => void) => [m1, m2].forEach(fn) } as unknown as THREE.Object3D, []);
  })();
  assert.equal(twoMeshes.morphs.get('jawOpen')?.length, 2);
});

test('reportCapabilities logs a report and names exactly what is missing', () => {
  const info = mock.method(console, 'info', () => {});
  const warn = mock.method(console, 'warn', () => {});
  try {
    const bare = inspectAvatar(fakeModel([], []).root, []);
    reportCapabilities(bare);
    assert.equal(info.mock.callCount(), 1);
    assert.match(String(info.mock.calls[0].arguments[0]), /Lip sync:\s+✗ none/);
    const message = String(warn.mock.calls[0].arguments[0]);
    for (const part of ['eye tracking disabled', 'blinking disabled', 'lip sync disabled', 'Neck bone']) assert.ok(message.includes(part), part);

    warn.mock.resetCalls();
    const jaw = inspectAvatar(fakeModel(['Neck', 'LeftEye', 'RightEye'], ['jawOpen', 'eyeBlinkLeft', 'eyeBlinkRight']).root, [clip('Idle'), clip('Talk')]);
    reportCapabilities(jaw);
    assert.match(String(warn.mock.calls[0].arguments[0]), /Only jawOpen found/);
    assert.match(String(info.mock.calls[1].arguments[0]), /Idle animation:\s+✓ Idle/);

    warn.mock.resetCalls();
    const full = inspectAvatar(fakeModel(['Neck', 'LeftEye', 'RightEye'], [...VISEMES, 'eyeBlinkLeft', 'eyeBlinkRight']).root, []);
    reportCapabilities(full);
    assert.equal(warn.mock.callCount(), 0, 'a complete rig produces no warning');
  } finally {
    info.mock.restore();
    warn.mock.restore();
  }
});

test('follow is a critically damped spring: converges without overshooting', () => {
  const s = spring();
  assert.deepEqual(s, { x: 0, v: 0 });
  let peak = 0;
  for (let i = 0; i < 600; i++) { follow(s, 1, 10, 1 / 60); peak = Math.max(peak, s.x); }
  assert.ok(peak <= 1 + 1e-9, 'never overshoots');
  assert.ok(Math.abs(s.x - 1) < 1e-4, 'settles on the target');
  const big = spring();
  follow(big, 5, 20, 10);
  assert.ok(Number.isFinite(big.x) && Math.abs(big.x - 5) < 1e-6, 'stable for a very long frame');
});

test('clamp and rand stay inside their bounds', () => {
  assert.equal(clamp(5, 0, 1), 1);
  assert.equal(clamp(-5, 0, 1), 0);
  assert.equal(clamp(0.4, 0, 1), 0.4);
  const random = mock.method(Math, 'random', () => 0.5);
  try { assert.equal(rand(2, 4), 3); } finally { random.mock.restore(); }
  for (let i = 0; i < 50; i++) { const v = rand(-1, 1); assert.ok(v >= -1 && v < 1); }
});

test('rotateWorld and turn rotate a bone in the world frame and ignore orphans', () => {
  const parent = new THREE.Bone();
  const bone = new THREE.Bone();
  parent.add(bone);
  parent.updateMatrixWorld(true);

  turn(bone, Math.PI / 2, 0);
  const forward = new THREE.Vector3(0, 0, 1).applyQuaternion(bone.getWorldQuaternion(new THREE.Quaternion()));
  assert.ok(Math.abs(forward.x - 1) < 1e-6 && Math.abs(forward.z) < 1e-6, 'yaw swings +Z towards +X');

  const pitched = new THREE.Bone();
  new THREE.Bone().add(pitched);
  turn(pitched, 0, Math.PI / 2);
  const up = new THREE.Vector3(0, 0, 1).applyQuaternion(pitched.getWorldQuaternion(new THREE.Quaternion()));
  assert.ok(up.y > 0.99, 'positive pitch looks up');

  const orphan = new THREE.Bone();
  rotateWorld(orphan, new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), 1));
  assert.ok(orphan.quaternion.equals(new THREE.Quaternion()), 'a bone with no parent is left alone');
  assert.doesNotThrow(() => turn(undefined, 1, 1));
});

test('MorphMixer sums contributions, clamps once, and skips morphs the model lacks', () => {
  const { root, mesh } = fakeModel([], ['eyeBlinkLeft', 'jawOpen']);
  const caps = inspectAvatar(root, []) as Capabilities;
  const mixer = new MorphMixer(caps);
  mixer.add('eyeBlinkLeft', 0.7);
  mixer.add('eyeBlinkLeft', 0.7);
  mixer.add('jawOpen', 0.25);
  mixer.add('mouthFunnel', 1); // not on the model
  mixer.write();
  assert.equal(mesh.morphTargetInfluences![0], 1, 'sum is clamped to 1');
  assert.equal(mesh.morphTargetInfluences![1], 0.25);

  mixer.write(); // nothing left over from the previous frame
  assert.equal(mesh.morphTargetInfluences![0], 1);
  mixer.add('jawOpen', 0.1);
  mixer.write();
  assert.equal(mesh.morphTargetInfluences![1], 0.1);
});
