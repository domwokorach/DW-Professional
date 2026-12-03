import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { pipelineTools, repoUrl } from '@/data/engineering';
import { formatWhen } from '@/lib/engineering/format';
import { useEngineeringStatus } from '@/components/engineering/use-engineering-status';
import { REPO_URL, type CoverageEvidence, type CoverageMetricKey, type EngineeringStatus } from '@/lib/engineering/types';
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

const latestCoverage = (status: EngineeringStatus): CoverageEvidence | null => {
  const { githubActions, jenkins } = status.coverage ?? {};
  if (!githubActions) return jenkins ?? null;
  if (!jenkins) return githubActions;
  return Date.parse(githubActions.timestamp ?? '') >= Date.parse(jenkins.timestamp ?? '') ? githubActions : jenkins;
};

export function EngineeringSection() {
  const t = useTheme();
  const retro = useRetro();
  const origin = process.env.EXPO_PUBLIC_API_ORIGIN || 'https://www.dominicwokorach.me';
  const { state, refresh, refreshing, canRefresh } = useEngineeringStatus(origin);
  const status = state.phase === 'ready' ? state.data : null;
  const [selectedSource, setSelectedSource] = useState<'latest' | 'githubActions' | 'jenkins'>('latest');
  const [detailsExpanded, setDetailsExpanded] = useState(false);
  const activeSource = selectedSource !== 'latest' && status?.coverage?.[selectedSource] ? selectedSource : 'latest';
  const coverage = status ? activeSource === 'latest' ? latestCoverage(status) : status.coverage?.[activeSource] ?? null : null;
  const availableSources: ('githubActions' | 'jenkins')[] = status
    ? (['githubActions', 'jenkins'] as const).filter((source) => status.coverage?.[source])
    : [];
  const sourceKey = coverage?.source === 'github-actions' ? 'githubActions' : 'jenkins';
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
  const referenceSha = coverage?.source === 'github-actions'
    ? status?.commit?.sha
    : coverage?.branch === status?.provenance?.reportBranch
      ? status?.provenance?.branchHead?.sha
      : null;
  const stale = Boolean(status?.stale || (coverage && referenceSha && referenceSha !== coverage.sha));

  return (
    <View>
      <SectionTag num="10" label="ENGINEERING" />
      <H2 em="Jenkins">{'GitHub Actions and '}</H2>
      <Body style={{ marginTop: 12 }}>Automated continuous integration and delivery pipelines validate code quality, application functionality, security, accessibility and production readiness.</Body>

      <View style={{ marginTop: 20, borderRadius: 18, borderWidth: 1, borderColor: t.line, backgroundColor: t.card, overflow: 'hidden' }}>
        <View style={{ flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: t.line, paddingHorizontal: 12, paddingVertical: 10 }}>
          <Text style={{ flex: 1, fontFamily: mono, fontSize: 10, letterSpacing: 0.8, color: t.text2 }}>TESTING TOOL</Text>
          <Text style={{ flex: 1.5, fontFamily: mono, fontSize: 10, letterSpacing: 0.8, color: t.text2 }}>PURPOSE</Text>
        </View>
        {pipelineTools.map((item) => (
          <View key={item.tool} style={{ paddingHorizontal: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: t.line }}>
            <View style={{ flexDirection: 'row' }}>
              <Text maxFontSizeMultiplier={maxScale.body} style={{ flex: 1, fontSize: 14, fontWeight: '700', color: t.ink }}>{item.tool}</Text>
              <Text maxFontSizeMultiplier={maxScale.body} style={{ flex: 1.5, fontSize: 13, lineHeight: 20, color: t.text3 }}>{item.purpose}</Text>
            </View>
            <Text maxFontSizeMultiplier={maxScale.caption} style={{ marginTop: 6, fontFamily: mono, fontSize: 11, color: t.text2 }}>{item.reportingSource}</Text>
          </View>
        ))}
      </View>

      <View style={{ marginTop: 24, padding: 18, borderRadius: 18, borderWidth: 1, borderColor: t.line, backgroundColor: t.card }}>
        <Text accessibilityRole="header" maxFontSizeMultiplier={maxScale.heading} style={{ fontFamily: 'Georgia', fontSize: 24, color: t.ink }}>Coverage Summary</Text>
        <Text maxFontSizeMultiplier={maxScale.body} style={{ marginTop: 6, fontSize: 13, lineHeight: 20, color: t.text3 }}>Live c8 results from the Node.js test runner.</Text>
        {state.phase === 'loading' ? <Text style={{ marginTop: 14, color: t.text2 }}>Loading verified coverage…</Text> : null}
        {state.phase === 'error' ? <Text style={{ marginTop: 14, color: t.text2 }}>Coverage evidence is unavailable right now.</Text> : null}
        {state.phase === 'ready' && !coverage ? <Text accessibilityLiveRegion="polite" style={{ marginTop: 14, color: t.text2 }}>{status?.stale ? 'Stale' : status?.sources?.githubActions || status?.sources?.jenkins ? 'Not published' : 'Unavailable'}: no complete c8 coverage report is available yet.</Text> : null}
        {coverage ? (
          <>
            {availableSources.length > 1 ? (
              <View accessibilityRole="radiogroup" accessibilityLabel="Coverage evidence source" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
                {([
                  ['githubActions', 'GitHub Actions'],
                  ['jenkins', 'Jenkins'],
                  ['latest', 'Latest report'],
                ] as const).map(([source, label]) => (
                  <Pressable key={source} accessibilityRole="radio" accessibilityState={{ checked: activeSource === source }} onPress={() => setSelectedSource(source)} style={{ minHeight: 44, justifyContent: 'center', paddingHorizontal: 12, borderWidth: 1, borderColor: t.line, borderRadius: 999, backgroundColor: activeSource === source ? t.cream2 : t.card }}>
                    <Text maxFontSizeMultiplier={maxScale.caption} style={{ fontFamily: mono, fontSize: 11, color: t.ink }}>{label}</Text>
                  </Pressable>
                ))}
              </View>
            ) : null}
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
            <View accessibilityLabel={`Historical coverage trend from the earliest to latest comparable ${coverage.source === 'github-actions' ? 'GitHub Actions' : 'Jenkins'} runs`} accessible style={{ marginTop: 18 }}>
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
              {coverage.source === 'github-actions' ? 'GitHub Actions' : 'Jenkins'} · {coverage.branch ?? 'Branch not published'} · {coverage.sha.slice(0, 7)} · {coverage.timestamp ? formatWhen(coverage.timestamp) : 'Timestamp not published'}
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
              {coverage.reportUrl ? <Pressable accessibilityRole="link" accessibilityLabel="Open coverage report evidence in browser" onPress={() => openUrl(coverage.reportUrl ?? '')} style={{ minHeight: 44, justifyContent: 'center' }}><Text style={{ fontFamily: mono, fontSize: 12, color: t.ink, textDecorationLine: 'underline' }}>Open {coverage.source === 'github-actions' ? 'Actions run and coverage artifacts' : 'Jenkins coverage evidence'} ↗</Text></Pressable> : null}
              <Pressable accessibilityRole="button" accessibilityState={{ disabled: !canRefresh }} disabled={!canRefresh} onPress={refresh} style={{ minHeight: 44, justifyContent: 'center', opacity: canRefresh ? 1 : 0.5 }}>
                <Text style={{ fontFamily: mono, fontSize: 12, color: t.ink, textDecorationLine: 'underline' }}>{refreshing ? 'Refreshing…' : 'Refresh coverage'}</Text>
              </Pressable>
            </View>
          </>
        ) : null}
      </View>

      <View style={{ gap: 10, marginTop: 20 }}>
        <Pressable accessibilityRole="link" accessibilityLabel="GitHub Actions, opens in browser" onPress={() => openUrl(`${REPO_URL}/actions`)} style={{ minHeight: 48, paddingHorizontal: 20, borderRadius: 999, borderWidth: 1, borderColor: t.line, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ fontSize: 14, color: t.ink }}>GitHub Actions</Text><Text style={{ fontSize: 14, color: t.ink }}>↗</Text>
        </Pressable>
        <Pressable accessibilityRole="link" accessibilityLabel="Jenkins pipeline, opens in browser" onPress={() => openUrl(repoUrl({ path: 'Jenkinsfile', kind: 'blob' }))} style={{ minHeight: 48, paddingHorizontal: 20, borderRadius: 999, borderWidth: 1, borderColor: t.line, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ fontSize: 14, color: t.ink }}>Jenkins pipeline</Text><Text style={{ fontSize: 14, color: t.ink }}>↗</Text>
        </Pressable>
      </View>
    </View>
  );
}
