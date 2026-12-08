// Edge cases of the form validators and the stage-evidence helpers: length limits, links and markup, phone numbers,
// file signatures and names, and what the Jenkins dashboard says when evidence is missing.
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { avatarExtension, cleanComment, cleanText, validateAvatar, validateComment, validateCommentField } from '../src/lib/comments';
import { extensionOf, formatBytes, matchesSignature, safeFilename, validateField, validateFields, validateFile } from '../src/lib/contact';
import { ciHeadline, leafStages, longestIds, stageEvidence, stagesForView, suiteRows } from '../src/lib/engineering/dashboard';
import type { JenkinsStage } from '../src/lib/engineering/types';

describe('comment fields', () => {
  test('text is normalised: invisible characters, line endings, spaces and blank lines', () => {
    assert.equal(cleanText('  A\u200Bda   Lovelace \r\n second  '), 'Ada Lovelace second');
    assert.equal(cleanText('a  b\r\n\r\n\r\n\r\n c \n d', true), 'a b\n\nc\nd');
    assert.equal(cleanText(undefined as unknown as string), '');
    assert.deepEqual(cleanComment({ fullName: ' Ada ', email: ' A@B.CO ', company: ' ', comment: 'x \n\n\n\n y' }), { fullName: 'Ada', email: 'a@b.co', company: '', comment: 'x\n\ny' });
  });

  test('markup, links and over-long values are each refused with their own message', () => {
    assert.match(validateCommentField('fullName', 'Ada <b>L</b>') ?? '', /plain text only/);
    assert.match(validateCommentField('fullName', 'A'.repeat(500)) ?? '', /under \d+ characters/);
    assert.match(validateCommentField('fullName', 'Ada www.example.com') ?? '', /links in your name/);
    assert.equal(validateCommentField('fullName', 'Ada Lovelace'), undefined);
    assert.match(validateCommentField('company', 'C'.repeat(500)) ?? '', /under \d+ characters/);
    assert.match(validateCommentField('company', 'see https://x.example') ?? '', /links here/);
    assert.equal(validateCommentField('company', ''), undefined);
    assert.match(validateCommentField('comment', 'word '.repeat(2000)) ?? '', /under \d+ characters/);
    assert.match(validateCommentField('comment', 'Brilliant work, see https://x.example for details') ?? '', /links in your comment/);
    assert.match(validateCommentField('comment', '') ?? '', /write your comment/);
    assert.match(validateCommentField('comment', 'short') ?? '', /at least \d+ characters/);
  });

  test('every field is checked and consent is required', () => {
    const errors = validateComment({ fullName: '', email: 'nope', company: '', comment: '' }, false);
    assert.deepEqual(Object.keys(errors).sort(), ['comment', 'consent', 'email', 'fullName']);
    assert.deepEqual(validateComment({ fullName: 'Ada Lovelace', email: 'ada@example.com', company: '', comment: 'A wonderful colleague and engineer.' }, true), {});
  });

  test('avatars: extension, reported type and size', () => {
    assert.equal(avatarExtension('noextension'), '');
    assert.equal(avatarExtension('Me.PNG'), '.png');
    assert.ok(validateAvatar({ name: 'me.gif', size: 10 }));
    assert.ok(validateAvatar({ name: 'me.png', size: 10, type: 'application/pdf' }));
    assert.match(validateAvatar({ name: 'me.png', size: 0, type: 'image/png' }) ?? '', /empty/);
    assert.ok(validateAvatar({ name: 'me.png', size: 50 * 1024 * 1024, type: 'image/png' }));
    assert.equal(validateAvatar({ name: 'me.png', size: 100, type: 'image/png' }), undefined);
    assert.equal(validateAvatar({ name: 'me.jpg', size: 100 }), undefined);
  });
});

describe('contact form', () => {
  test('names, phone numbers, company and message limits', () => {
    assert.match(validateField('fullName', 'N'.repeat(101)) ?? '', /under 100/);
    assert.equal(validateField('mobileNumber', ''), undefined);
    assert.equal(validateField('mobileNumber', '+44 7700 900123'), undefined);
    for (const bad of ['abc', '12345', '1'.repeat(16), '+44 (0) x']) assert.match(validateField('mobileNumber', bad) ?? '', /valid phone number/, bad);
    assert.match(validateField('company', 'C'.repeat(121)) ?? '', /under 120/);
    assert.match(validateField('projectType', 'nonsense') ?? '', /project type/);
    assert.match(validateField('message', 'm'.repeat(50_000)) ?? '', /under [\d,]+ characters/);
    assert.match(validateField('message', '') ?? '', /enter a message/);
    assert.deepEqual(Object.keys(validateFields({ fullName: '', email: '', mobileNumber: '', company: '', projectType: '', message: '' } as never)).sort(), ['email', 'fullName', 'message', 'projectType']);
  });

  test('files: type, emptiness, size and the byte format', () => {
    assert.equal(extensionOf('cv'), '');
    assert.ok(validateFile({ name: 'run.exe', size: 5 }));
    assert.match(validateFile({ name: 'a.pdf', size: 0 }) ?? '', /empty/);
    assert.ok(validateFile({ name: 'a.pdf', size: 100 }, 10));
    assert.equal(validateFile({ name: 'a.PDF', size: 5 }), undefined);
    assert.deepEqual([formatBytes(10), formatBytes(2048), formatBytes(3 * 1024 * 1024)], ['10 B', '2 KB', '3.0 MB']);
  });

  test('file names are made safe and short', () => {
    assert.equal(safeFilename('C:\\Users\\me\\My CV (final)!.pdf'), 'My CV _final_.pdf');
    assert.equal(safeFilename('../../etc/passwd'), 'passwd');
    assert.equal(safeFilename('***.png'), '_.png');
    assert.equal(safeFilename('x'.repeat(200) + '.pdf').length, 84);
    assert.equal(safeFilename('   .pdf'), 'attachment.pdf');
    assert.equal(safeFilename('/'), 'attachment');
  });

  test('a renamed file cannot pass: every type is checked against its leading bytes', () => {
    const b = (...n: number[]) => Uint8Array.from(n);
    assert.equal(matchesSignature('a.pdf', b(0x25, 0x50, 0x44, 0x46)), true);
    assert.equal(matchesSignature('a.png', b(0x89, 0x50, 0x4e, 0x47)), true);
    assert.equal(matchesSignature('a.jpg', b(0xff, 0xd8, 0xff)), true);
    assert.equal(matchesSignature('a.jpeg', b(0xff, 0xd8, 0xff)), true);
    assert.equal(matchesSignature('a.docx', b(0x50, 0x4b, 0x03, 0x04)), true);
    assert.equal(matchesSignature('a.doc', b(0xd0, 0xcf, 0x11, 0xe0)), true);
    assert.equal(matchesSignature('a.webp', b(0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50)), true);
    assert.equal(matchesSignature('a.webp', b(0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x41, 0x56, 0x45)), false, 'RIFF but not WEBP');
    assert.equal(matchesSignature('a.pdf', b(0x4d, 0x5a)), false);
    assert.equal(matchesSignature('a.exe', b(0x4d, 0x5a)), false);
  });
});

describe('Jenkins dashboard helpers', () => {
  const stage = (id: string, extra: Partial<JenkinsStage> = {}): JenkinsStage => ({ id, label: id.toUpperCase(), state: 'passed', ...extra });

  test('no stages gives no leaves; durations are kept only when numeric', () => {
    assert.deepEqual(leafStages(null), []);
    const leaves = leafStages([stage('a', { durationMs: 5 }), stage('b'), stage('g', { children: [stage('c', { durationMs: 9 })] })]);
    assert.deepEqual(leaves.map((l) => [l.id, l.durationMs, l.group]), [['a', 5, null], ['b', null, null], ['c', 9, 'G']]);
  });

  test('views filter and order stages; only stages that took time are emphasised', () => {
    const leaves = leafStages([stage('a', { durationMs: 5 }), stage('b', { state: 'failed', durationMs: 5 }), stage('c', { state: 'skipped' }), stage('d', { state: 'unstable', durationMs: 20 }), stage('e', { durationMs: 0 })]);
    assert.deepEqual(stagesForView(leaves, 'order').length, 5);
    assert.deepEqual(stagesForView(leaves, 'longest').map((s) => s.id), ['d', 'a', 'b', 'e'], 'ties keep pipeline order; stages with no time are left out');
    assert.deepEqual(stagesForView(leaves, 'passed').map((s) => s.id), ['a', 'e']);
    assert.deepEqual(stagesForView(leaves, 'failed').map((s) => s.id), ['b', 'd']);
    assert.deepEqual(stagesForView(leaves, 'skipped').map((s) => s.id), ['c']);
    assert.deepEqual([...longestIds(leaves, 2)], ['d', 'a']);
  });

  test('the CI headline keeps the diagnostic text apart and never changes the state', () => {
    assert.deepEqual(ciHeadline({ state: 'passed' }), { headline: '', detail: null });
    assert.deepEqual(ciHeadline({ state: 'failed', detail: '  failure  ' }), { headline: 'failure', detail: null });
    assert.deepEqual(ciHeadline({ state: 'blocked', detail: 'Account locked' }), { headline: 'Account locked', detail: null });
    const billing = ciHeadline({ state: 'blocked', detail: 'Recent billing issue' });
    assert.match(billing.headline, /billing restriction/);
    assert.equal(billing.detail, 'Recent billing issue');
  });

  test('suite rows say why a number is missing, and skipped tests are never counted as passed', () => {
    const rows = suiteRows({ unit: { passed: 0, failed: 0, skipped: 3 }, component: { passed: 0, failed: 0, skipped: 0 }, integration: { passed: 4, failed: 0, skipped: 1 } });
    assert.match(rows[0].note ?? '', /All 3 tests were skipped/);
    assert.equal(rows[1].note, 'No tests executed');
    assert.equal(rows[2].note, '1 skipped; not counted as passed');
    assert.equal(rows[3].note, 'Not published for this build');
    assert.equal(rows[5].note, 'Not run: needs a deployed URL');
    assert.equal(suiteRows(null).every((r) => r.rate === null), true);
  });

  test('stage evidence: coverage, suites, browsers and missing results', () => {
    const suites = { unit: { passed: 5, failed: 0, skipped: 2 }, e2e: { passed: 9, failed: 1, skipped: 0 }, component: { passed: 0, failed: 0, skipped: 0 } };
    assert.match(stageEvidence('cv', { suites: null, coverage: { statements: 80, lines: 81, branches: 82, functions: 83 } })?.text ?? '', /statements 80%, lines 81%/);
    assert.doesNotMatch(stageEvidence('cv', { suites: null, coverage: { lines: 81, branches: 82, functions: 83 } })?.text ?? '', /statements/);
    assert.equal(stageEvidence('cv', { suites: null, coverage: null }), null);
    assert.equal(stageEvidence('zz', { suites, coverage: null }), null);
    assert.deepEqual(stageEvidence('un', { suites, coverage: null }), { text: '5 passed, 0 failed, 2 skipped. 2 skipped; not counted as passed', caution: true });
    assert.match(stageEvidence('ch', { suites, coverage: null })?.text ?? '', /all browsers combined/);
    assert.equal(stageEvidence('ch', { suites, coverage: null })?.caution, false);
    assert.deepEqual(stageEvidence('cm', { suites, coverage: null }), { text: 'No test results published for this stage', caution: true });
    assert.equal(stageEvidence('ff', { suites: null, coverage: null }), null, 'a browser stage with nothing published says nothing');
    assert.equal(stageEvidence('sm', { suites: null, coverage: null }), null);
    assert.equal(stageEvidence('it', { suites: null, coverage: null })?.caution, true);
  });
});
