import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { Easing, ReduceMotion, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { overallState, relationLabel } from '@/lib/engineering/actions';
import { testBreakdown } from '@/lib/engineering/dashboard';
import { formatWhen, selectTestReport, testingStatus } from '@/lib/engineering/format';
import { REPO_URL, STATUS_LABELS, type CheckState, type CoverageThresholds, type EngineeringStatus, type WorkflowEvidence, type WorkflowKey } from '@/lib/engineering/types';
import { openUrl } from '~/lib/links';
import { maxScale, mono, useTheme } from '~/theme';
import { Counter, Ring } from './JenkinsEvidence';

const WORKFLOWS: { key: WorkflowKey; title: string; summary: string }[] = [
  { key: 'ci', title: 'CI', summary: 'Lint, type checks, tests, browser tests, production build, Expo bundles and the design-token build.' },
  { key: 'accessibility', title: 'Accessibility', summary: 'Standalone axe-core audit of the live site, separate from the axe checks that run inside CI.' },
  { key: 'security', title: 'Security', summary: 'Dependency audit, repository hygiene and dependency review.' },
  { key: 'codeql', title: 'CodeQL', summary: 'Static analysis of JavaScript and TypeScript. A passing run is not proof that no vulnerabilities exist.' },
  { key: 'deployment', title: 'Deployment verification', summary: 'Smoke tests against the deployed site after Vercel reports a successful production deployment.' },
];

const METRICS = ['lines', 'branches', 'functions', 'statements'] as const;
const timing = (to: number) => withTiming(to, { duration: 700, easing: Easing.out(Easing.cubic), reduceMotion: ReduceMotion.System });

function useStateColour() {
  const t = useTheme();
  return (s: CheckState | 'checking') => (s === 'passed' ? t.live : s === 'failed' || s === 'blocked' ? (t.dark ? '#ff9a9a' : '#a3262a') : s === 'running' ? t.accent : s === 'stale' || s === 'unstable' ? (t.dark ? '#f2c46b' : '#8a5a00') : t.text2);
}

/** State as text and a dot, never colour alone. */
function Pill({ state, label }: { state: CheckState | 'checking'; label?: string }) {
  const t = useTheme();
  const colour = useStateColour();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7, minHeight: 26, paddingHorizontal: 11, borderRadius: 999, borderWidth: 1, borderColor: t.line, alignSelf: 'flex-start' }}>
      <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: colour(state) }} />
      <Text maxFontSizeMultiplier={maxScale.label} style={{ fontFamily: mono, fontSize: 11, letterSpacing: 0.9, textTransform: 'uppercase', color: t.ink }}>{label ?? (state === 'checking' ? 'Checking' : STATUS_LABELS[state])}</Text>
    </View>
  );
}

function CoverageBar({ label, value, threshold }: { label: string; value: number | null; threshold?: number }) {
  const t = useTheme();
  const w = useSharedValue(0);
  useEffect(() => { w.value = timing(value ?? 0); }, [value, w]);
  const style = useAnimatedStyle(() => ({ width: `${w.value}%` }));
  const verdict = value === null || threshold === undefined ? null : value >= threshold ? 'met' : 'below threshold';
  const said = value === null ? 'not published' : `${value}%`;
  return (
    <View accessible accessibilityLabel={`${label} coverage ${said}${threshold !== undefined ? `. Threshold ${threshold}%${verdict ? `, ${verdict}` : ''}` : ''}`} style={{ paddingVertical: 8, gap: 5 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text importantForAccessibility="no" style={{ fontSize: 14, color: t.ink, textTransform: 'capitalize' }}>{label}</Text>
        <Text importantForAccessibility="no" style={{ fontFamily: mono, fontSize: 13, color: t.ink }}>{value === null ? 'Not published' : `${value}%`}</Text>
      </View>
      <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ height: 8, borderRadius: 4, backgroundColor: t.line, overflow: 'hidden' }}>
        <Animated.View style={[{ height: 8, borderRadius: 4, backgroundColor: t.accent }, style]} />
        {threshold !== undefined ? <View style={{ position: 'absolute', top: 0, bottom: 0, left: `${threshold}%`, width: 2, backgroundColor: t.ink, opacity: 0.75 }} /> : null}
      </View>
      {threshold !== undefined ? <Text importantForAccessibility="no" style={{ fontFamily: mono, fontSize: 11.5, color: t.text2 }}>Threshold {threshold}%{verdict ? ` · ${verdict}` : ''}</Text> : null}
    </View>
  );
}

function WorkflowRow({ w, evidence, children }: { w: (typeof WORKFLOWS)[number]; evidence: WorkflowEvidence | null; children?: React.ReactNode }) {
  const t = useTheme();
  const [open, setOpen] = useState(false);
  const state: CheckState = evidence?.check.state ?? 'unavailable';
  const checks = evidence?.checks ?? [];
  return (
    <View style={{ borderTopWidth: 1, borderTopColor: t.line, paddingVertical: 12, gap: 6 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
        <Text accessibilityRole="header" maxFontSizeMultiplier={maxScale.heading} style={{ fontSize: 16, color: t.ink, fontFamily: 'Georgia' }}>{w.title}</Text>
        <Pill state={state} />
      </View>
      <Text maxFontSizeMultiplier={maxScale.body} style={{ fontSize: 13, lineHeight: 19, color: t.text3 }}>{w.summary}</Text>
      {evidence ? (
        <>
          {evidence.check.detail ? <Text style={{ fontFamily: mono, fontSize: 12, color: t.text2 }}>{evidence.check.detail}</Text> : null}
          {evidence.sha ? <Text style={{ fontFamily: mono, fontSize: 12, color: t.text2 }}>{evidence.shortSha}{evidence.branch ? ` on ${evidence.branch}` : ''}{evidence.updatedAt ? ` · ${formatWhen(evidence.updatedAt)}` : ''}</Text> : null}
          <Text maxFontSizeMultiplier={maxScale.body} style={{ fontSize: 13, lineHeight: 19, color: t.ink }}>{relationLabel(evidence)}</Text>
          {evidence.target ? <Text style={{ fontFamily: mono, fontSize: 12, color: t.text2 }}>Target {evidence.target}</Text> : null}
          {children}
          {checks.length > 0 ? (
            <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }} accessibilityLabel={`${open ? 'Hide' : 'Show'} ${w.title} jobs and steps, ${checks.length}`} onPress={() => setOpen((v) => !v)} style={{ minHeight: 44, justifyContent: 'center' }}>
              <Text style={{ fontFamily: mono, fontSize: 12, color: t.ink, textDecorationLine: 'underline' }}>{open ? 'Hide' : 'Show'} jobs and steps ({checks.length})</Text>
            </Pressable>
          ) : null}
          {open ? checks.map((c) => (
            <View key={c.id} accessible accessibilityLabel={`${c.label}: ${STATUS_LABELS[c.state]}${c.note ? `. ${c.note}` : ''}`} style={{ paddingLeft: 10, paddingVertical: 4, gap: 2 }}>
              <Text importantForAccessibility="no" style={{ fontSize: 13.5, color: t.ink }}>{c.label} · {STATUS_LABELS[c.state]}</Text>
              {c.note ? <Text importantForAccessibility="no" style={{ fontSize: 12, color: t.text2 }}>{c.note}</Text> : null}
            </View>
          )) : null}
          {evidence.runUrl ? (
            <Pressable accessibilityRole="link" accessibilityLabel={`${w.title} workflow run, opens in browser`} onPress={() => openUrl(evidence.runUrl as string)} hitSlop={8} style={{ minHeight: 44, justifyContent: 'center' }}>
              <Text style={{ fontFamily: mono, fontSize: 12, color: t.ink, textDecorationLine: 'underline' }}>Workflow run ↗</Text>
            </Pressable>
          ) : null}
        </>
      ) : <Text style={{ fontSize: 13, color: t.text2 }}>GitHub did not return this workflow. Nothing is guessed.</Text>}
    </View>
  );
}

/**
 * GitHub Actions evidence for Expo (native and web), from the same /api/engineering/status model and the same shared helpers
 * as the website: attribution, pass rate, thresholds. No browser-only API is used; motion respects the system reduce-motion setting.
 */
export default function ActionsEvidence({ status, stale, thresholds }: { status: EngineeringStatus; stale: boolean; thresholds?: CoverageThresholds | null }) {
  const t = useTheme();
  const actions = status.actions ?? null;
  const head = actions?.head ?? null;
  const good = status.lastSuccessfulBuild;
  const testing = testingStatus(status);
  const report = selectTestReport(status);
  const overall = report ? testBreakdown(report.tests) : null;
  const passing = actions ? Object.values(actions.workflows).filter((w) => w?.check.state === 'passed').length : 0;
  const axeInCi = actions?.workflows.ci?.checks.find((c) => c.id === 'browser') ?? null;
  const h = (text: string) => <Text accessibilityRole="header" style={{ marginTop: 18, fontFamily: mono, fontSize: 11.5, letterSpacing: 2, textTransform: 'uppercase', color: t.text2 }}>{text}</Text>;
  const fact = (term: string, value: string) => (
    <View key={term} accessible accessibilityLabel={`${term}: ${value}`} style={{ paddingVertical: 10, borderTopWidth: 1, borderTopColor: t.line }}>
      <Text importantForAccessibility="no" style={{ fontSize: 13, color: t.text2 }}>{term}</Text>
      <Text importantForAccessibility="no" maxFontSizeMultiplier={maxScale.body} style={{ marginTop: 2, fontSize: 14, lineHeight: 20, color: t.ink }}>{value}</Text>
    </View>
  );
  const link = (label: string, href: string) => (
    <Pressable key={label} accessibilityRole="link" accessibilityLabel={`${label}, opens in browser`} onPress={() => openUrl(href)} hitSlop={8} style={{ minHeight: 44, justifyContent: 'center' }}>
      <Text style={{ fontFamily: mono, fontSize: 12, color: t.ink, textDecorationLine: 'underline' }}>{label} ↗</Text>
    </Pressable>
  );

  return (
    <View>
      <Text maxFontSizeMultiplier={maxScale.body} style={{ marginTop: 8, fontSize: 13.5, lineHeight: 20, color: t.text3 }}>Reporting sources: <Text style={{ color: t.ink, fontWeight: '600' }}>GitHub Actions</Text>, <Text style={{ color: t.ink, fontWeight: '600' }}>Jenkins CI/CD</Text> and <Text style={{ color: t.ink, fontWeight: '600' }}>Vercel</Text>. Engineering results are independently verified and associated with the commit, workflow or deployment that produced them.</Text>

      <View style={{ marginTop: 8 }}>
        {fact('Latest successful CI run', good ? `${good.sha.slice(0, 7)} · ${formatWhen(good.at)}${!head ? ' · master HEAD could not be confirmed' : good.sha === head.sha ? ' · this is the latest commit' : ` · older than master (${head.shortSha}); does not verify the latest commit`}` : 'No successful CI run found')}
        {fact('Latest commit', status.commit ? `${status.commit.shortSha} ${status.commit.message} (read from master, not from a workflow run)` : 'Not available')}
        {fact('Production deployment (Vercel)', `${STATUS_LABELS[status.deployment.state]}${status.provenance?.deployed ? ` · commit ${status.provenance.deployed.shortSha}` : ''}`)}
        {fact('GitHub Actions', actions ? `${STATUS_LABELS[overallState(actions.workflows)]} · ${passing} of ${WORKFLOWS.length} workflows passed for the commit they verify${stale ? ' · stale data' : ''}` : 'Unavailable')}
      </View>

      {h('GitHub Actions workflows')}
      {WORKFLOWS.map((w) => (
        <WorkflowRow key={w.key} w={w} evidence={actions?.workflows[w.key] ?? null}>
          {w.key === 'accessibility' && axeInCi ? <Text maxFontSizeMultiplier={maxScale.body} style={{ fontSize: 13, lineHeight: 19, color: t.text2 }}>Also inside CI, separately: {axeInCi.label} · {STATUS_LABELS[axeInCi.state]}.</Text> : null}
        </WorkflowRow>
      ))}

      {h('Automated testing')}
      <View style={{ marginTop: 8, gap: 8 }}>
        <Pill state={testing.state} label={testing.label} />
        <Text maxFontSizeMultiplier={maxScale.body} style={{ fontSize: 13, lineHeight: 19, color: t.text2 }}>{testing.detail}</Text>
      </View>
      {overall ? (
        <>
          <View style={{ marginTop: 12, flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <Ring value={overall.rate} label="Pass rate" />
            <Text maxFontSizeMultiplier={maxScale.caption} style={{ flex: 1, fontSize: 12.5, lineHeight: 18, color: t.text2 }}>{overall.rate === null ? 'Unavailable: no test executed.' : `${overall.rate}% of executed tests passed.`} Pass rate = passed ÷ (passed + failed). Skipped tests are never counted as passed.</Text>
          </View>
          <View style={{ marginTop: 12, flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            <Counter label="Total" value={overall.total} />
            <Counter label="Passed" value={overall.segments[0].value} />
            <Counter label="Failed" value={overall.segments[1].value} />
            <Counter label="Skipped" value={overall.segments[2].value} />
          </View>
        </>
      ) : null}

      {h('Tests and coverage')}
      <Text maxFontSizeMultiplier={maxScale.body} style={{ marginTop: 6, fontSize: 13, lineHeight: 19, color: t.text2 }}>Coverage is the code executed by the tests. It is not the pass rate.</Text>
      {METRICS.map((m) => <CoverageBar key={m} label={m} value={typeof report?.coverage?.[m] === 'number' ? (report?.coverage?.[m] as number) : null} threshold={thresholds?.[m]} />)}
      <View style={{ marginTop: 6 }}>
        {report?.runUrl ? link('CI run that published the report', report.runUrl) : null}
        {report ? link('Commit tested', report.evidenceUrl) : null}
        {link('All workflows', `${REPO_URL}/actions`)}
      </View>
    </View>
  );
}
