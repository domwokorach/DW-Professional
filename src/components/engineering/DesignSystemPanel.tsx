'use client';

import { ArrowUpRight, Box, Moon, Palette, Sun, Zap } from 'lucide-react';
import { REPO_URL } from '@/lib/engineering/types';

const DEFAULT_BRANCH = 'master';

const DESIGN_TOKENS = [
  { group: 'Colour', tokens: ['--ink', '--cream', '--gold', '--gold-ink', '--live'] },
  { group: 'Spacing / Radius', tokens: ['--radius-sm', '--radius-md', '--radius-lg', '--radius-pill'] },
  { group: 'Motion', tokens: ['--dur-micro', '--dur-control', '--dur-base', '--dur-reveal', '--ease-out'] },
  { group: 'Typography', tokens: ['--font-mono'] },
  { group: 'Z-index', tokens: ['--z-nav', '--z-overlay', '--z-modal'] },
];

const DESIGN_SYSTEM_VERSION = '1.0.1';

const VALIDATIONS = [
  { label: 'Light theme tokens', state: 'consistent' as const },
  { label: 'Dark theme tokens', state: 'consistent' as const },
  { label: 'Reduced-motion fallbacks', state: 'consistent' as const },
  { label: 'Focus-ring contrast', state: 'consistent' as const },
  { label: 'Touch-target size (44px)', state: 'consistent' as const },
];

export default function DesignSystemPanel() {
  return (
    <section className="eng-panel" aria-labelledby="ds-heading">
      <div className="eng-panel__bar">
        <h3 id="ds-heading" className="eng-panel__title">Design Systems</h3>
      </div>
      <p className="eng-panel__intro">
        DOMINIC Design System — plain CSS design tokens shared across the Next.js site, the Expo app and a published npm package.
      </p>

      <div className="ds-cols">
        <div className="ds-col">
          <h4 className="eng-sub"><Palette size={13} strokeWidth={1.7} aria-hidden="true" />DOMINIC Design Tokens</h4>

          <dl className="eng-facts">
            <div className="eng-fact">
              <dt>Package</dt>
              <dd><code>@domwokorach/dw-professional-design-tokens</code></dd>
            </div>
            <div className="eng-fact">
              <dt>Version</dt>
              <dd>
                <span className="ds-version-badge">v{DESIGN_SYSTEM_VERSION}</span>
              </dd>
            </div>
            <div className="eng-fact">
              <dt>CSS Source</dt>
              <dd>
                <a className="eng-evidence" href={`${REPO_URL}/blob/${DEFAULT_BRANCH}/src/styles/base.css`} target="_blank" rel="noopener noreferrer">
                  src/styles/base.css<ArrowUpRight size={12} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </dd>
            </div>
            <div className="eng-fact">
              <dt>Package Source</dt>
              <dd>
                <a className="eng-evidence" href={`${REPO_URL}/tree/${DEFAULT_BRANCH}/packages/design-tokens`} target="_blank" rel="noopener noreferrer">
                  packages/design-tokens<ArrowUpRight size={12} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </dd>
            </div>
            <div className="eng-fact">
              <dt>Consumers</dt>
              <dd>Next.js site, Expo mobile app</dd>
            </div>
          </dl>

          <h4 className="eng-sub" style={{ marginTop: 20 }}><Box size={13} strokeWidth={1.7} aria-hidden="true" />Token Groups</h4>
          <ul className="ds-token-groups" role="list">
            {DESIGN_TOKENS.map(({ group, tokens }) => (
              <li key={group} className="ds-token-group">
                <span className="ds-token-group__name">{group}</span>
                <ul className="ds-token-list" role="list">
                  {tokens.map((t) => <li key={t}><code>{t}</code></li>)}
                </ul>
              </li>
            ))}
          </ul>
        </div>

        <div className="ds-col">
          <h4 className="eng-sub">
            <Sun size={13} strokeWidth={1.7} aria-hidden="true" />
            <Moon size={13} strokeWidth={1.7} aria-hidden="true" />
            Theme Consistency
          </h4>
          <p className="eng-panel__body">
            All design tokens are defined on <code>:root</code> and redefined for <code>:root[data-theme=&quot;dark&quot;]</code>. Components consume tokens; they never hard-code light or dark colour values.
          </p>
          <ul className="ds-validations" role="list">
            {VALIDATIONS.map(({ label, state }) => (
              <li key={label} className={`ds-validation ds-validation--${state}`}>
                <Zap size={12} strokeWidth={1.75} aria-hidden="true" />
                {label}
                <span className="ds-validation__badge">{state === 'consistent' ? 'Consistent' : 'Inconsistent'}</span>
              </li>
            ))}
          </ul>

          <h4 className="eng-sub" style={{ marginTop: 20 }}>Design Guide</h4>
          <dl className="eng-facts">
            <div className="eng-fact">
              <dt>Design spec</dt>
              <dd>
                <a className="eng-evidence" href={`${REPO_URL}/blob/${DEFAULT_BRANCH}/DESIGN.md`} target="_blank" rel="noopener noreferrer">
                  DESIGN.md<ArrowUpRight size={12} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </dd>
            </div>
            <div className="eng-fact">
              <dt>Styling rule</dt>
              <dd>Plain CSS per section · No Tailwind</dd>
            </div>
            <div className="eng-fact">
              <dt>Registry components</dt>
              <dd>shadcn/ui, Animate UI, Aceternity UI — hand-ported to scoped CSS</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
