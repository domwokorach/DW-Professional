import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { pipelineTools } from '@/data/engineering';
import { formatWhen } from '@/lib/engineering/format';
import { useEngineeringStatus } from '@/components/engineering/use-engineering-status';
import { REPO_URL, STATUS_LABELS, type CheckState, type CoverageEvidence, type CoverageMetricKey, type EngineeringStatus, type ToolId, type WorkflowKey } from '@/lib/engineering/types';
import { openUrl } from '~/lib/links';
import { maxScale, mono, useTheme } from '~/theme';
import { useRetro } from '~/theme/retro';
import { Body, H2, SectionTag } from '~/components/ui';

const metricKeys: { key: CoverageMetricKey; label: string }[] = [
  { key: 'statements', label: 'Statements' },
  { key: 'branches', label: 'Branches' },
  { key: 'functions', label: 'Functions' },
  { key: 'lines', label: 'Lines' },
];

const toolIds: Record<string, ToolId> = {
  ESLint: 'eslint',
  TypeScript: 'typescript',
  'Node.js': 'unit',
  Playwright: 'playwright',
  'axe-core': 'axe',
  CodeQL: 'codeql',
  SonarQube: 'sonar',
  Lighthouse: 'lighthouse',
};

const coverageKeys = new Set(['statements', 'branches', 'functions', 'lines']);
const workflowRows: { key: WorkflowKey; title: string }[] = [
  { key: 'ci', title: 'Continuous Integration' },
  { key: 'accessibility', title: 'Accessibility Audit' },
  { key: 'security', title: 'Security & Dependency Audit' },
  { key: 'codeql', title: 'CodeQL Analysis' },
  { key: 'deployment', title: 'Deployment Verification' },
  { key: 'lighthouse', title: 'Lighthouse CI' },
  { key: 'sonar', title: 'SonarQube' },
];

const latestCoverage = (status: EngineeringStatus): CoverageEvidence | null => status.coverage?.githubActions ?? null;
const durationLabel = (duration: number | null | undefined) => {
  if (duration == null || !Number.isFinite(duration) || duration < 0) return 'Not reported';
  const seconds = Math.round(duration / 1000);
  return seconds < 60 ? `${seconds}s` : `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
};

export function EngineeringSection() {
  const t = useTheme();
  const retro = useRetro();
  const origin = process.env.EXPO_PUBLIC_API_ORIGIN || 'https://www.dominicwokorach.me';
  const { state, refresh, refreshing, canRefresh } = useEngineeringStatus(origin);
  const status = state.phase === 'ready' ? state.data : null;
  const [detailsExpanded, setDetailsExpanded] = useState(false);
  const coverage = status ? latestCoverage(status) : null;
  const toolResults = new Map((status?.tools ?? []).map((tool) => [tool.id, tool]));
  const workflowHistory = status?.actions?.history ?? [];
  const sourceKey = 'githubActions';
  const history = coverage && status
    ? status.coverage?.history[sourceKey].filter((point) => point.branch === coverage.branch && point.suite === coverage.suite) ?? []
    : [];
  const points = coverage
    ? [coverage, ...history.filter((point) => point.sha !== coverage.sha)]
      .sort((a, b) => Date.parse(b.timestamp ?? '') - Date.parse(a.timestamp ?? ''))
      .slice(0, 5)
    : [];
  const previous = coverage ? points.find((point) => point.sha !== coverage.sha) : undefined;
  const changeFor = (key: CoverageMetricKey) => {
    const old = previous?.metrics[key].pct;
    if (old === undefined || !coverage) return 'Not published';
    const delta = Math.round((coverage.metrics[key].pct - old) * 100) / 100;
    return delta === 0 ? 'No change' : `${delta > 0 ? '+' : ''}${delta.toFixed(2)} percentage points`;
  };
  const referenceSha = status?.commit?.sha ?? null;
  const stale = Boolean(status?.stale || (coverage && referenceSha && referenceSha !== coverage.sha));

  return (
    <View>
      <SectionTag num="10" label="ENGINEERING" />
      <H2 em="Actions">{'GitHub '}</H2>
      <Body style={{ marginTop: 12 }}>Automated continuous integration and delivery pipelines validate code quality, application functionality, security, accessibility and production readiness. Results below come from GitHub Actions on master; production deployment evidence is reported separately.</Body>

      <View style={{ marginTop: 20, borderRadius: 18, borderWidth: 1, borderColor: t.line, backgroundColor: t.card, overflow: 'hidden' }}>
        <View style={{ borderBottomWidth: 1, borderBottomColor: t.line, paddingHorizontal: 12, paddingVertical: 12 }}>
          <Text accessibilityRole="header" maxFontSizeMultiplier={maxScale.heading} style={{ fontFamily: 'Georgia', fontSize: 21, color: t.ink }}>Testing and quality tools</Text>
          <Text maxFontSizeMultiplier={maxScale.body} style={{ marginTop: 5, fontSize: 12, lineHeight: 18, color: t.text3 }}>Missing metrics are unpublished, not zero.</Text>
        </View>
        {pipelineTools.map((item) => {
          const tool = toolResults.get(toolIds[item.tool]);
          const toolState = state.phase === 'loading' ? null : tool?.state ?? 'unavailable';
          const stateLabel = toolState ? tool?.label ?? STATUS_LABELS[toolState] : 'Checking';
          const stateColour = toolState === 'passed' ? t.live
            : toolState === 'failed' || toolState === 'blocked' ? retro.danger
              : toolState === 'running' || toolState === 'pending' || toolState === 'stale' ? t.accent
                : t.text2;
          const isStale = Boolean(status?.stale || tool?.freshness === 'stale');
          const otherMetrics = tool?.metrics.filter((metric) => !coverageKeys.has(metric.key)) ?? [];
          const coverageMetrics = tool?.metrics.filter((metric) => coverageKeys.has(metric.key)) ?? [];
          const timestamp = tool?.executedAt ? formatWhen(tool.executedAt) : 'Not reported';
          const duration = tool?.durationMs == null ? 'Not reported' : `${Math.round(tool.durationMs / 1000)} s`;

          return (
            <View key={item.tool} style={{ paddingHorizontal: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: t.line, gap: 5 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                <Text maxFontSizeMultiplier={maxScale.body} style={{ fontSize: 14, fontWeight: '700', color: t.ink }}>{item.tool}</Text>
                <Text accessibilityLabel={`${item.tool} status: ${isStale ? 'Stale' : stateLabel}`} maxFontSizeMultiplier={maxScale.label} style={{ fontFamily: mono, fontSize: 11, color: isStale ? t.accent : stateColour }}>{isStale ? 'Stale' : stateLabel}</Text>
              </View>
              <Text maxFontSizeMultiplier={maxScale.body} style={{ fontSize: 13, lineHeight: 19, color: t.text3 }}>{item.purpose}</Text>
              <Text maxFontSizeMultiplier={maxScale.caption} style={{ fontSize: 11.5, lineHeight: 17, color: t.text2 }}>
                Results: {otherMetrics.length ? otherMetrics.map((metric) => `${metric.label} ${metric.value}`).join(' · ') : 'Not reported'}
              </Text>
              <Text maxFontSizeMultiplier={maxScale.caption} style={{ fontSize: 11.5, lineHeight: 17, color: t.text2 }}>
                Coverage: {coverageMetrics.length ? coverageMetrics.map((metric) => `${metric.label} ${metric.value}`).join(' · ') : 'Not reported'}
              </Text>
              <Text maxFontSizeMultiplier={maxScale.caption} style={{ fontFamily: mono, fontSize: 10.5, lineHeight: 16, color: t.text2 }}>
                Duration {duration} · Commit {tool?.shortSha ?? 'Not reported'} · Branch {tool?.branch ?? 'Not reported'} · Last execution {timestamp}
              </Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
                {tool?.jobUrl ? <Pressable accessibilityRole="link" accessibilityLabel={`${item.tool} GitHub job, opens in browser`} onPress={() => openUrl(tool.jobUrl ?? '')} style={{ minHeight: 44, justifyContent: 'center' }}><Text style={{ fontFamily: mono, fontSize: 11.5, color: t.ink, textDecorationLine: 'underline' }}>Job evidence</Text></Pressable> : null}
                {tool?.reportUrl && tool.reportUrl !== tool.jobUrl ? <Pressable accessibilityRole="link" accessibilityLabel={`${item.tool} GitHub report, opens in browser`} onPress={() => openUrl(tool.reportUrl ?? '')} style={{ minHeight: 44, justifyContent: 'center' }}><Text style={{ fontFamily: mono, fontSize: 11.5, color: t.ink, textDecorationLine: 'underline' }}>Report</Text></Pressable> : null}
              </View>
            </View>
          );
        })}
        <View style={{ paddingHorizontal: 12, paddingVertical: 12, gap: 8 }}>
          <Text maxFontSizeMultiplier={maxScale.caption} style={{ fontFamily: mono, fontSize: 10.5, lineHeight: 16, color: t.text2 }}>
            Reporting source: GitHub Actions · Branch: master · Last verified: {status ? formatWhen(status.fetchedAt) : state.phase === 'loading' ? 'Checking' : 'Not available'}
          </Text>
          <Pressable accessibilityRole="button" accessibilityLabel={refreshing ? 'Refreshing GitHub Actions evidence' : 'Refresh GitHub Actions evidence'} accessibilityState={{ disabled: !canRefresh }} disabled={!canRefresh} onPress={refresh} style={{ minHeight: 44, justifyContent: 'center', opacity: canRefresh ? 1 : 0.5 }}>
            <Text maxFontSizeMultiplier={maxScale.body} style={{ fontFamily: mono, fontSize: 12, color: t.ink, textDecorationLine: 'underline' }}>{refreshing ? 'Refreshing…' : 'Refresh testing results'}</Text>
          </Pressable>
        </View>
      </View>

      <View style={{ marginTop: 24, paddingHorizontal: 16, borderRadius: 18, borderWidth: 1, borderColor: t.line, backgroundColor: t.card }}>
        <Text accessibilityRole="header" maxFontSizeMultiplier={maxScale.heading} style={{ paddingTop: 16, fontFamily: 'Georgia', fontSize: 21, color: t.ink }}>GitHub Actions workflows</Text>
        <Text maxFontSizeMultiplier={maxScale.body} style={{ marginTop: 5, marginBottom: 8, fontSize: 12, lineHeight: 18, color: t.text3 }}>Latest workflow evidence is linked to the commit and branch GitHub reports.</Text>
        {workflowRows.map(({ key, title }) => {
          const evidence = status?.actions?.workflows[key];
          const workflowState: CheckState | null = state.phase === 'loading' ? null : evidence?.check.state ?? 'unavailable';
          const stateLabel = workflowState ? STATUS_LABELS[workflowState] : 'Checking';
          const stateColour = workflowState === 'passed' ? t.live
            : workflowState === 'failed' || workflowState === 'blocked' ? retro.danger
              : workflowState === 'running' || workflowState === 'pending' || workflowState === 'stale' ? t.accent
                : t.text2;

          return (
            <View key={key} style={{ paddingVertical: 11, borderTopWidth: 1, borderTopColor: t.line, gap: 5 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                <Text maxFontSizeMultiplier={maxScale.body} style={{ flex: 1, fontSize: 14, fontWeight: '700', color: t.ink }}>{title}</Text>
                <Text accessibilityLabel={`${title} status: ${stateLabel}`} maxFontSizeMultiplier={maxScale.label} style={{ fontFamily: mono, fontSize: 11, color: stateColour }}>{stateLabel}</Text>
              </View>
              {evidence ? <Text maxFontSizeMultiplier={maxScale.caption} style={{ fontFamily: mono, fontSize: 10.5, lineHeight: 16, color: t.text2 }}>
                {evidence.shortSha ?? 'Commit not reported'} · {evidence.branch ?? 'Branch not reported'} · {evidence.updatedAt ? formatWhen(evidence.updatedAt) : 'Timestamp not reported'} · {durationLabel(evidence.durationMs)}
              </Text> : <Text maxFontSizeMultiplier={maxScale.caption} style={{ fontSize: 11, color: t.text2 }}>{state.phase === 'loading' ? 'Checking GitHub Actions…' : 'No workflow evidence is available.'}</Text>}
              {evidence?.runUrl ? <Pressable accessibilityRole="link" accessibilityLabel={`${title} workflow run, opens in browser`} onPress={() => openUrl(evidence.runUrl ?? '')} style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}><Text style={{ fontFamily: mono, fontSize: 11.5, color: t.ink, textDecorationLine: 'underline' }}>Workflow run</Text></Pressable> : null}
            </View>
          );
        })}
        <Text accessibilityRole="header" maxFontSizeMultiplier={maxScale.body} style={{ paddingTop: 14, paddingBottom: 8, borderTopWidth: 1, borderTopColor: t.line, fontSize: 14, fontWeight: '700', color: t.ink }}>Recent workflow history ({workflowHistory.length})</Text>
        {workflowHistory.length ? workflowHistory.map((item) => {
          const historyColour = item.state === 'passed' ? t.live
            : item.state === 'failed' || item.state === 'blocked' ? retro.danger
              : item.state === 'running' || item.state === 'pending' || item.state === 'stale' ? t.accent
                : t.text2;
          return (
            <View key={`${item.key}-${item.runUrl}`} style={{ paddingVertical: 10, borderTopWidth: 1, borderTopColor: t.line, gap: 4 }}>
              <Text maxFontSizeMultiplier={maxScale.body} style={{ fontSize: 13, fontWeight: '700', color: t.ink }}>{item.name} · <Text style={{ color: historyColour }}>{STATUS_LABELS[item.state]}</Text></Text>
              <Text maxFontSizeMultiplier={maxScale.caption} style={{ fontFamily: mono, fontSize: 10.5, lineHeight: 16, color: t.text2 }}>{item.sha.slice(0, 7)} · {item.branch ?? 'Branch not reported'} · {formatWhen(item.updatedAt)} · {durationLabel(item.durationMs)}</Text>
              <Pressable accessibilityRole="link" accessibilityLabel={`${item.name} historical workflow run, opens in browser`} onPress={() => openUrl(item.runUrl)} style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}><Text style={{ fontFamily: mono, fontSize: 11.5, color: t.ink, textDecorationLine: 'underline' }}>Workflow run</Text></Pressable>
            </View>
          );
        }) : <Text maxFontSizeMultiplier={maxScale.caption} style={{ paddingBottom: 14, fontSize: 11, color: t.text2 }}>{status ? 'No recent workflow runs were returned by GitHub Actions.' : 'History is not available until GitHub Actions responds.'}</Text>}
      </View>

      <View style={{ marginTop: 24, padding: 18, borderRadius: 18, borderWidth: 1, borderColor: t.line, backgroundColor: t.card }}>
        <Text accessibilityRole="header" maxFontSizeMultiplier={maxScale.heading} style={{ fontFamily: 'Georgia', fontSize: 24, color: t.ink }}>Coverage Summary</Text>
        <Text maxFontSizeMultiplier={maxScale.body} style={{ marginTop: 6, fontSize: 13, lineHeight: 20, color: t.text3 }}>Live c8 results from the Node.js test runner.</Text>
        {state.phase === 'loading' ? <Text style={{ marginTop: 14, color: t.text2 }}>Loading verified coverage…</Text> : null}
        {state.phase === 'error' ? <Text style={{ marginTop: 14, color: t.text2 }}>Coverage evidence is unavailable right now.</Text> : null}
        {state.phase === 'ready' && !coverage ? <Text accessibilityLiveRegion="polite" style={{ marginTop: 14, color: t.text2 }}>{status?.stale ? 'Stale' : status?.sources?.githubActions ? 'Not published' : 'Unavailable'}: no complete c8 coverage report is available yet.</Text> : null}
        {coverage ? (
          <>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
              <Text style={{ fontFamily: mono, fontSize: 11, color: stale ? t.text2 : coverage.coverageState === 'passed' ? t.live : coverage.coverageState === 'failed' ? retro.danger : t.text2 }}>
                {stale ? 'STALE' : coverage.coverageState.toUpperCase()} THRESHOLD
              </Text>
              <Text style={{ fontFamily: mono, fontSize: 11, color: t.text2 }}>TESTS: {coverage.testState.toUpperCase()}</Text>
            </View>
            {metricKeys.map(({ key, label }) => {
              const metric = coverage.metrics[key];
              return (
                <View key={key} style={{ marginTop: 14 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
                    <Text maxFontSizeMultiplier={maxScale.body} style={{ fontSize: 14, fontWeight: '700', color: t.ink }}>{label}</Text>
                    <Text maxFontSizeMultiplier={maxScale.label} style={{ fontFamily: mono, fontSize: 12, color: t.ink }}>{metric.pct.toFixed(2)}%</Text>
                  </View>
                  <View accessibilityRole="progressbar" accessibilityLabel={`${label} coverage`} accessibilityValue={{ min: 0, max: 100, now: metric.pct }} style={{ height: 7, marginTop: 7, borderRadius: 99, backgroundColor: t.line, overflow: 'hidden' }}>
                    <View style={{ width: `${metric.pct}%`, height: '100%', backgroundColor: metric.pct >= metric.threshold ? t.live : (t.dark ? '#ff9a9a' : '#a3262a') }} />
                  </View>
                  <Text maxFontSizeMultiplier={maxScale.caption} style={{ marginTop: 5, fontSize: 11, color: t.text2 }}>{metric.covered.toLocaleString('en-GB')} covered · {(metric.total - metric.covered).toLocaleString('en-GB')} uncovered · threshold {metric.threshold}% · {metric.pct >= metric.threshold ? 'Passed' : 'Failed'} · Change: {changeFor(key)}</Text>
                </View>
              );
            })}
            <View accessibilityLabel="Historical coverage trend from the earliest to latest comparable GitHub Actions runs" accessible style={{ marginTop: 18 }}>
              <Text maxFontSizeMultiplier={maxScale.body} style={{ fontSize: 13, fontWeight: '700', color: t.ink }}>Historical coverage trend</Text>
              <Text maxFontSizeMultiplier={maxScale.caption} style={{ marginTop: 4, fontSize: 11, color: t.text2 }}>Each bar is one comparable run; sources, branches and suites stay separate.</Text>
              {metricKeys.map(({ key, label }) => (
                <View key={key} style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 10 }}>
                  <Text maxFontSizeMultiplier={maxScale.caption} style={{ width: 72, fontSize: 11, color: t.text2 }}>{label}</Text>
                  <View style={{ height: 34, flexDirection: 'row', alignItems: 'flex-end', gap: 4 }}>
                    {points.slice().reverse().map((point) => (
                      <View key={point.sha} accessibilityLabel={`${point.sha.slice(0, 7)}: ${point.metrics[key].pct.toFixed(2)} percent`} style={{ width: 10, height: Math.max(2, point.metrics[key].pct * 0.32), borderRadius: 3, backgroundColor: t.accent }} />
                    ))}
                  </View>
                </View>
              ))}
            </View>
            <Text maxFontSizeMultiplier={maxScale.caption} style={{ marginTop: 14, fontFamily: mono, fontSize: 11, color: t.text2 }}>
              GitHub Actions · {coverage.branch ?? 'Branch not published'} · {coverage.sha.slice(0, 7)} · {coverage.timestamp ? formatWhen(coverage.timestamp) : 'Timestamp not published'}
            </Text>
            <Pressable accessibilityRole="button" accessibilityState={{ expanded: detailsExpanded }} onPress={() => setDetailsExpanded((expanded) => !expanded)} style={{ minHeight: 44, justifyContent: 'center', marginTop: 6 }}>
              <Text maxFontSizeMultiplier={maxScale.body} style={{ fontSize: 13, fontWeight: '700', color: t.ink }}>{detailsExpanded ? 'Hide detailed coverage evidence' : 'Show detailed coverage evidence'}</Text>
            </Pressable>
            {detailsExpanded ? (
              <View style={{ gap: 6 }}>
                <Text maxFontSizeMultiplier={maxScale.caption} style={{ fontSize: 11, color: t.text2 }}>Workflow: {coverage.workflow}</Text>
                <Text maxFontSizeMultiplier={maxScale.caption} style={{ fontSize: 11, color: t.text2 }}>Test suite: {coverage.suite}</Text>
                <Text maxFontSizeMultiplier={maxScale.caption} style={{ fontSize: 11, color: t.text2 }}>Commit: {coverage.sha}</Text>
                <Text maxFontSizeMultiplier={maxScale.caption} style={{ fontSize: 11, color: t.text2 }}>Configured thresholds are read from .c8rc.json.</Text>
              </View>
            ) : null}
            <View style={{ marginTop: 10, gap: 8 }}>
              {coverage.reportUrl ? <Pressable accessibilityRole="link" accessibilityLabel="Open coverage report evidence in browser" onPress={() => openUrl(coverage.reportUrl ?? '')} style={{ minHeight: 44, justifyContent: 'center' }}><Text style={{ fontFamily: mono, fontSize: 12, color: t.ink, textDecorationLine: 'underline' }}>Open GitHub Actions run and coverage artifacts ↗</Text></Pressable> : null}
            </View>
          </>
        ) : null}
      </View>

      <View style={{ gap: 10, marginTop: 20 }}>
        <Pressable accessibilityRole="link" accessibilityLabel="GitHub Actions, opens in browser" onPress={() => openUrl(`${REPO_URL}/actions`)} style={{ minHeight: 48, paddingHorizontal: 20, borderRadius: 999, borderWidth: 1, borderColor: t.line, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ fontSize: 14, color: t.ink }}>GitHub Actions</Text><Text style={{ fontSize: 14, color: t.ink }}>↗</Text>
        </Pressable>
      </View>
    </View>
  );
}
