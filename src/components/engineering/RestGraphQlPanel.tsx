'use client';

import { ArrowUpRight, Braces, Database, GitBranch, Globe, Lock, Server, Zap } from 'lucide-react';
import { REPO_URL } from '@/lib/engineering/types';
import type { EngineeringStatus } from '@/lib/engineering/types';
import { formatWhen } from '@/lib/engineering/format';
import { EvidenceLink } from './EvidenceLink';

const REST_FEATURES = [
  { icon: Globe, label: 'HTTP Methods', detail: 'GET, POST, PATCH, DELETE, HEAD' },
  { icon: Server, label: 'Response Format', detail: 'JSON, PDF binary, event streams' },
  { icon: Lock, label: 'Authentication', detail: 'Session cookies, one-time tokens, rate limits' },
  { icon: Database, label: 'Request Validation', detail: 'Zod-validated inputs at API boundary' },
  { icon: Zap, label: 'Rate Limiting', detail: 'Per-instance sliding-window counter' },
  { icon: GitBranch, label: 'Error Handling', detail: 'Generic errors returned; details logged server-side' },
];

const GQL_FEATURES = [
  { label: 'Endpoint', detail: 'https://api.github.com/graphql' },
  { label: 'Query', detail: 'contributionsCollection → contributionCalendar' },
  { label: 'Variables', detail: '$login: String!, $from: DateTime, $to: DateTime' },
  { label: 'Response Validation', detail: 'Full shape validation before any value reaches a client' },
  { label: 'Error Handling', detail: 'HTTP 200 with errors[] body is detected and thrown' },
  { label: 'Rate Limit', detail: 'Blocked-until guard; hourly revalidation' },
  { label: 'Caching', detail: 'Next.js revalidate(3600); stale fallback on failure' },
  { label: 'Credentials', detail: 'GITHUB_TOKEN server-side only; never in bundle or HTML' },
];

function GraphQlEvidence({ status }: { status: EngineeringStatus | null }) {
  const ci = status?.actions?.workflows?.ci;
  const sha = ci?.sha;
  const updatedAt = ci?.updatedAt;

  return (
    <div className="restgql__evidence">
      <h4 className="eng-sub"><Braces size={13} strokeWidth={1.7} aria-hidden="true" />GraphQL Integration Evidence</h4>
      <dl className="eng-facts">
        <div className="eng-fact">
          <dt>Implementation</dt>
          <dd>
            <EvidenceLink href={`${REPO_URL}/blob/${DEFAULT_BRANCH}/src/lib/github/contributions.server.ts`}>
              contributions.server.ts
            </EvidenceLink>
          </dd>
        </div>
        <div className="eng-fact">
          <dt>API Route</dt>
          <dd>
            <EvidenceLink href={`${REPO_URL}/blob/${DEFAULT_BRANCH}/src/app/api/github/contributions/route.ts`}>
              /api/github/contributions
            </EvidenceLink>
          </dd>
        </div>
        {sha && (
          <div className="eng-fact">
            <dt>Last Verified SHA</dt>
            <dd>
              <EvidenceLink href={`${REPO_URL}/commit/${sha}`}>{sha.slice(0, 7)}</EvidenceLink>
            </dd>
          </div>
        )}
        {updatedAt && (
          <div className="eng-fact">
            <dt>Last Verified At</dt>
            <dd>{formatWhen(updatedAt)}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}

const DEFAULT_BRANCH = 'master';

export default function RestGraphQlPanel({ status }: { status: EngineeringStatus | null }) {
  return (
    <section className="eng-panel" aria-labelledby="restgql-heading">
      <div className="eng-panel__bar">
        <h3 id="restgql-heading" className="eng-panel__title">REST and GraphQL</h3>
      </div>
      <p className="eng-panel__intro">
        DW-Professional uses a hybrid API: Next.js Route Handlers implement the REST API for all application services, and GitHub&rsquo;s official GraphQL endpoint powers the contribution calendar.
      </p>

      <div className="restgql__cols">
        <div className="restgql__col">
          <h4 className="eng-sub"><Server size={13} strokeWidth={1.7} aria-hidden="true" />REST — Next.js Route Handlers</h4>
          <p className="eng-panel__body">
            Resource-based endpoints under <code>/api/</code> handle authentication, data retrieval, file uploads, comments, company search, contact and administration. Each route validates inputs, enforces rate limits and returns structured JSON errors.
          </p>
          <dl className="restgql__features">
            {REST_FEATURES.map(({ icon: Icon, label, detail }) => (
              <div key={label} className="restgql__feature">
                <dt><Icon size={13} strokeWidth={1.7} aria-hidden="true" />{label}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
          <div className="restgql__link-row">
            <a className="eng-evidence" href={`${REPO_URL}/tree/${DEFAULT_BRANCH}/src/app/api`} target="_blank" rel="noopener noreferrer">
              Browse API routes<ArrowUpRight size={12} strokeWidth={1.75} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="restgql__col">
          <h4 className="eng-sub"><Braces size={13} strokeWidth={1.7} aria-hidden="true" />GraphQL — GitHub API</h4>
          <p className="eng-panel__body">
            The GitHub contribution calendar is sourced directly from GitHub&rsquo;s official GraphQL endpoint. No third-party contribution API or scraper is used. All credentials stay server-side; the query and variables are compiled at build time.
          </p>
          <dl className="restgql__features">
            {GQL_FEATURES.map(({ label, detail }) => (
              <div key={label} className="restgql__feature">
                <dt>{label}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
          {status && <GraphQlEvidence status={status} />}
        </div>
      </div>
    </section>
  );
}
