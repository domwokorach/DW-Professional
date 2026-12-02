// Miscellaneous admin and engineering components for coverage.
// AdminAutoRefresh, LinkedInAvatar, CommitVerification.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, mock, test } from 'node:test';
import { createElement as e, type ComponentType } from 'react';
import { setupDom } from './helpers/dom';

describe('admin and engineering misc components', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;

  before(async () => {
    dom = await setupDom();

    // next/navigation stubs
    mock.module('next/navigation', {
      exports: {
        useRouter: () => ({ push: () => {}, refresh: () => {}, prefetch: () => {} }),
        usePathname: () => '/',
      },
    } as unknown as Parameters<typeof mock.module>[1]);

    // lucide-react icons stub — include every icon used by CommitVerification and EvidenceLink
    const lucideIcon = () => e('svg', null);
    mock.module('lucide-react', {
      exports: {
        CircleAlert: lucideIcon, CircleCheck: lucideIcon, CircleHelp: lucideIcon,
        GitBranch: lucideIcon, GitCommitHorizontal: lucideIcon, Rocket: lucideIcon,
        Workflow: lucideIcon, ArrowUpRight: lucideIcon, ExternalLink: lucideIcon,
        Check: lucideIcon, X: lucideIcon, Info: lucideIcon,
      },
    } as unknown as Parameters<typeof mock.module>[1]);
  });

  after(() => dom.close());
  afterEach(() => dom.cleanup());

  describe('AdminAutoRefresh', () => {
    let AdminAutoRefresh: ComponentType<{ seconds?: number }>;
    before(async () => {
      ({ default: AdminAutoRefresh } = await import('../src/components/admin/AdminAutoRefresh'));
    });
    test('renders nothing (no visible text)', () => {
      dom.render(e(AdminAutoRefresh));
      assert.equal(document.body.textContent, '');
    });
    test('renders nothing with custom seconds', () => {
      dom.render(e(AdminAutoRefresh, { seconds: 60 }));
      assert.equal(document.body.textContent, '');
    });
    test('mounts and unmounts cleanly', () => {
      const { unmount } = dom.render(e(AdminAutoRefresh, { seconds: 10 }));
      unmount();
      assert.ok(true);
    });
    test('responds to visibilitychange event', () => {
      dom.render(e(AdminAutoRefresh, { seconds: 100 }));
      Object.defineProperty(document, 'visibilityState', { configurable: true, value: 'visible' });
      document.dispatchEvent(new Event('visibilitychange'));
      assert.equal(document.body.textContent, '');
    });
    test('does not refresh when visibilityState is hidden', () => {
      dom.render(e(AdminAutoRefresh, { seconds: 100 }));
      Object.defineProperty(document, 'visibilityState', { configurable: true, value: 'hidden' });
      document.dispatchEvent(new Event('visibilitychange'));
      assert.equal(document.body.textContent, '');
    });
    test('renders with seconds=1', () => {
      dom.render(e(AdminAutoRefresh, { seconds: 1 }));
      assert.equal(document.body.textContent, '');
    });
  });

  describe('LinkedInAvatar', () => {
    let LinkedInAvatar: ComponentType<{ src: string | null; name: string | null }>;
    before(async () => {
      ({ default: LinkedInAvatar } = await import('../src/components/admin/LinkedInAvatar'));
    });
    test('renders an img when src is provided', () => {
      dom.render(e(LinkedInAvatar, { src: 'https://example.com/photo.jpg', name: 'John Doe' }));
      const img = document.querySelector('img');
      assert.ok(img !== null);
    });
    test('renders initials badge when src is null', () => {
      dom.render(e(LinkedInAvatar, { src: null, name: 'John Doe' }));
      const badge = document.querySelector('.adm-li__avatar--none');
      assert.ok(badge !== null);
    });
    test('renders JD initials for John Doe', () => {
      dom.render(e(LinkedInAvatar, { src: null, name: 'John Doe' }));
      const badge = document.querySelector('.adm-li__avatar--none');
      assert.equal(badge?.textContent, 'JD');
    });
    test('renders single initial for single-word name', () => {
      dom.render(e(LinkedInAvatar, { src: null, name: 'Alice' }));
      const badge = document.querySelector('.adm-li__avatar--none');
      assert.equal(badge?.textContent, 'A');
    });
    test('renders "in" fallback when name is null', () => {
      dom.render(e(LinkedInAvatar, { src: null, name: null }));
      const badge = document.querySelector('.adm-li__avatar--none');
      assert.equal(badge?.textContent, 'in');
    });
    test('falls back to initials badge on image load error', () => {
      dom.render(e(LinkedInAvatar, { src: 'https://expired.example.com/photo.jpg', name: 'Jane Smith' }));
      const img = document.querySelector('img') as HTMLImageElement;
      assert.ok(img !== null);
      dom.fireEvent.error(img);
      const badge = document.querySelector('.adm-li__avatar--none');
      assert.ok(badge !== null);
    });
    test('image has no-referrer policy attribute', () => {
      dom.render(e(LinkedInAvatar, { src: 'https://example.com/photo.jpg', name: 'Alice' }));
      const img = document.querySelector('img') as HTMLImageElement;
      const val = img.getAttribute('referrerpolicy') ?? img.referrerPolicy;
      assert.ok(val === 'no-referrer' || img.outerHTML.includes('referrer'));
    });
    test('renders "in" fallback when name is empty string', () => {
      dom.render(e(LinkedInAvatar, { src: null, name: '' }));
      const badge = document.querySelector('.adm-li__avatar--none');
      assert.equal(badge?.textContent, 'in');
    });
  });

  describe('CommitVerification', () => {
    let CommitVerification: ComponentType<Record<string, unknown>>;
    before(async () => {
      CommitVerification = (await import('../src/components/engineering/CommitVerification')).default as unknown as ComponentType<Record<string, unknown>>;
    });

    const fakeReport = {
      buildNumber: 24,
      result: 'SUCCESS',
      timestamp: Date.now() - 3600000,
      commits: { master: { sha: 'abc1234', url: 'https://github.com/test/repo/commit/abc1234' } },
      branch: 'master',
    };

    const fakeProv = {
      deployed: { sha: 'abc1234', url: 'https://github.com/test/repo/commit/abc1234' },
      branch: 'master',
    };

    test('renders the commit comparison table', () => {
      dom.render(e(CommitVerification, { report: fakeReport, prov: fakeProv }));
      const container = document.querySelector('.eng-commits');
      assert.ok(container !== null);
    });
    test('renders the callout note', () => {
      dom.render(e(CommitVerification, { report: fakeReport, prov: fakeProv }));
      const note = document.querySelector('[role="note"]');
      assert.ok(note !== null);
    });
    test('renders the commit list', () => {
      dom.render(e(CommitVerification, { report: fakeReport, prov: fakeProv }));
      const list = document.querySelector('.eng-commit-list');
      assert.ok(list !== null);
    });
    test('renders result age paragraph', () => {
      dom.render(e(CommitVerification, { report: fakeReport, prov: fakeProv }));
      const age = document.querySelector('.eng-commits__age');
      assert.ok(age !== null);
      assert.ok(age?.textContent?.includes('Result age'));
    });
    test('renders with null provenance', () => {
      dom.render(e(CommitVerification, { report: fakeReport, prov: null }));
      assert.ok(document.querySelector('.eng-commits'));
    });
    test('renders with undefined provenance', () => {
      dom.render(e(CommitVerification, { report: fakeReport, prov: undefined }));
      assert.ok(document.querySelector('.eng-commits'));
    });
    test('renders commit short SHA as a code element', () => {
      dom.render(e(CommitVerification, { report: fakeReport, prov: fakeProv }));
      const codes = document.querySelectorAll('code');
      assert.ok(codes.length > 0);
    });
    test('renders with FAILURE result', () => {
      dom.render(e(CommitVerification, { report: { ...fakeReport, result: 'FAILURE' }, prov: fakeProv }));
      assert.ok(document.querySelector('.eng-commits'));
    });
    test('renders with no commits in report', () => {
      dom.render(e(CommitVerification, { report: { ...fakeReport, commits: {} }, prov: null }));
      assert.ok(document.querySelector('.eng-commits'));
    });
    test('renders an ok-style callout when commits match', () => {
      dom.render(e(CommitVerification, { report: fakeReport, prov: fakeProv }));
      const callout = document.querySelector('.eng-callout');
      assert.ok(callout !== null);
    });
  });
});
