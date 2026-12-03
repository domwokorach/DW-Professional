import { Pressable, Text, View } from 'react-native';
import { pipelineTools } from '@/data/engineering';
import { formatWhen } from '@/lib/engineering/format';
import { useEngineeringStatus } from '@/components/engineering/use-engineering-status';
import { REPO_URL, STATUS_LABELS, type CheckState, type ToolId, type WorkflowKey } from '@/lib/engineering/types';
import { openUrl } from '~/lib/links';
import { maxScale, mono, useTheme } from '~/theme';
import { useRetro } from '~/theme/retro';
import { Body, H2, SectionTag } from '~/components/ui';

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
  const toolResults = new Map((status?.tools ?? []).map((tool) => [tool.id, tool]));
  const workflowHistory = status?.actions?.history ?? [];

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

      <View style={{ gap: 10, marginTop: 20 }}>
        <Pressable accessibilityRole="link" accessibilityLabel="GitHub Actions, opens in browser" onPress={() => openUrl(`${REPO_URL}/actions`)} style={{ minHeight: 48, paddingHorizontal: 20, borderRadius: 999, borderWidth: 1, borderColor: t.line, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ fontSize: 14, color: t.ink }}>GitHub Actions</Text><Text style={{ fontSize: 14, color: t.ink }}>↗</Text>
        </Pressable>
      </View>
    </View>
  );
}
