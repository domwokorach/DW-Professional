import { useEffect, useState } from 'react';
import { AccessibilityInfo, Pressable, Text, View } from 'react-native';
import Animated, { Easing, ReduceMotion, useAnimatedProps, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import { leafStages, formatDuration, stageEvidence, stagesForView, suiteRows, testBreakdown } from '@/lib/engineering/dashboard';
import { commitComparison, formatWhen, jenkinsNotPublished, type CommitRow } from '@/lib/engineering/format';
import { REPO_URL, STATUS_LABELS, type EngineeringStatus, type JenkinsReport } from '@/lib/engineering/types';
import { openUrl } from '~/lib/links';
import { maxScale, mono, useTheme } from '~/theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const R = 34;
const C = 2 * Math.PI * R;
/** Same wording as the website's commit comparison. */
const matchText = (r: CommitRow) => (r.tested ? 'Reference' : r.match === null ? 'Cannot compare' : r.match ? 'Same as tested' : 'Different commit');
const RULE = 'Pass rate = passed ÷ executed tests. Skipped tests did not run and are never counted as passed.';

/** Counts up once on mount; shows the final value straight away when the system asks for reduced motion. */
export function useCount(value: number) {
  const [shown, setShown] = useState(value);
  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;
    let cancelled = false;
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (cancelled || reduce || value === 0) return;
      let step = 0;
      setShown(0);
      timer = setInterval(() => {
        step += 1;
        setShown(Math.round(value * Math.min(1, step / 20)));
        if (step >= 20 && timer) clearInterval(timer);
      }, 35);
    }).catch(() => undefined);
    return () => { cancelled = true; if (timer) clearInterval(timer); };
  }, [value]);
  return shown;
}

const timing = (to: number) => withTiming(to, { duration: 700, easing: Easing.out(Easing.cubic), reduceMotion: ReduceMotion.System });

export function Ring({ value, label }: { value: number | null; label: string }) {
  const t = useTheme();
  const offset = useSharedValue(C);
  useEffect(() => { offset.value = timing(value === null ? C : C * (1 - value / 100)); }, [value, offset]);
  const props = useAnimatedProps(() => ({ strokeDashoffset: offset.value }));
  const stroke = value === null ? t.text2 : value >= 80 ? t.live : (t.dark ? '#f2c46b' : '#8a5a00');
  return (
    <View accessible accessibilityRole="progressbar" accessibilityLabel={value === null ? `${label}: unavailable` : `${label}: ${value}%`} accessibilityValue={value === null ? undefined : { min: 0, max: 100, now: value }} style={{ width: 88, height: 88, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={88} height={88} viewBox="0 0 88 88" style={{ position: 'absolute' }}>
        <Circle cx={44} cy={44} r={R} stroke={t.line} strokeWidth={8} fill="none" />
        {value !== null && <AnimatedCircle cx={44} cy={44} r={R} stroke={stroke} strokeWidth={8} strokeLinecap="round" fill="none" strokeDasharray={C} animatedProps={props} transform="rotate(-90 44 44)" />}
      </Svg>
      <Text importantForAccessibility="no" style={{ fontFamily: mono, fontSize: 18, color: t.ink }}>{value === null ? '—' : `${value}%`}</Text>
    </View>
  );
}

export function Bar({ value }: { value: number | null }) {
  const t = useTheme();
  const w = useSharedValue(0);
  useEffect(() => { w.value = timing(value ?? 0); }, [value, w]);
  const style = useAnimatedStyle(() => ({ width: `${w.value}%` }));
  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ height: 8, borderRadius: 4, backgroundColor: t.line, overflow: 'hidden' }}>
      <Animated.View style={[{ height: 8, borderRadius: 4, backgroundColor: t.accent }, style]} />
    </View>
  );
}

export function Counter({ label, value }: { label: string; value: number }) {
  const t = useTheme();
  const shown = useCount(value);
  return (
    <View accessible accessibilityLabel={`${label}: ${value}`} style={{ flexBasis: '47%', flexGrow: 1, padding: 10, borderRadius: 12, borderWidth: 1, borderColor: t.line }}>
      <Text importantForAccessibility="no" style={{ fontFamily: mono, fontSize: 20, color: t.ink }}>{shown}</Text>
      <Text importantForAccessibility="no" style={{ fontSize: 12, color: t.text2 }}>{label}</Text>
    </View>
  );
}

function StageRow({ stage, report }: { stage: ReturnType<typeof leafStages>[number]; report: JenkinsReport }) {
  const t = useTheme();
  const [open, setOpen] = useState(false);
  const proof = stageEvidence(stage.id, report);
  const verified = stage.state === 'passed' && !proof?.caution;
  const glyph = verified ? '✓' : stage.state === 'passed' ? '⚠' : stage.state === 'failed' || stage.state === 'unstable' ? '✕' : '–';
  const color = verified ? t.live : stage.state === 'failed' ? (t.dark ? '#ff9a9a' : '#a3262a') : stage.state === 'passed' ? (t.dark ? '#f2c46b' : '#8a5a00') : t.text2;
  const time = formatDuration(stage.durationMs);
  return (
    <View style={{ borderTopWidth: 1, borderTopColor: t.line }}>
      <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }} accessibilityLabel={`${stage.label}, ${STATUS_LABELS[stage.state]}${time ? `, ${time}` : ''}. ${open ? 'Collapse' : 'Expand'} evidence`} onPress={() => setOpen((o) => !o)} style={{ minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Text importantForAccessibility="no" style={{ width: 18, textAlign: 'center', fontSize: 15, color }}>{glyph}</Text>
        <Text importantForAccessibility="no" maxFontSizeMultiplier={maxScale.body} style={{ flex: 1, fontSize: 14, color: t.ink }}>{stage.label}</Text>
        <Text importantForAccessibility="no" style={{ fontFamily: mono, fontSize: 12, color: t.text2 }}>{time ?? '—'}</Text>
      </Pressable>
      {open && (
        <View style={{ paddingBottom: 10, paddingLeft: 28, gap: 2 }}>
          <Text maxFontSizeMultiplier={maxScale.body} style={{ fontSize: 13, color: t.text2 }}>Result: {STATUS_LABELS[stage.state]}</Text>
          {proof ? <Text maxFontSizeMultiplier={maxScale.body} style={{ fontSize: 13, lineHeight: 19, color: proof.caution ? (t.dark ? '#f2c46b' : '#8a5a00') : t.ink }}>{proof.text}</Text> : <Text style={{ fontSize: 13, color: t.text2 }}>Jenkins reported this stage; no separate test evidence is published for it.</Text>}
        </View>
      )}
    </View>
  );
}

/** Jenkins evidence for Expo (native and web): pass rates, counts, coverage and stage evidence, all from the published report. */
export default function JenkinsEvidence({ status }: { status: EngineeringStatus }) {
  const t = useTheme();
  const report = status.jenkinsReport ?? null;
  const overall = testBreakdown(report?.tests);
  const incomplete = report?.testsComplete === false;
  const counts = useCount(overall?.total ?? 0);
  if (!report) {
    return <Text style={{ marginTop: 10, fontSize: 14, lineHeight: 21, color: t.text2 }}>{status.jenkins.state === 'unavailable' && !jenkinsNotPublished(status.jenkins) ? 'Jenkins results are unavailable right now. GitHub Actions results are unaffected.' : 'Jenkins results have not been published for this commit.'}</Text>;
  }
  const rows = suiteRows(report.suites);
  const cov = report.coverage;
  const metrics: [string, number][] = [];
  if (cov) for (const [label, value] of [['Statements', cov.statements], ['Lines', cov.lines], ['Branches', cov.branches], ['Functions', cov.functions]] as const) if (typeof value === 'number') metrics.push([label, value]);
  const stages = leafStages(report.stages);
  const longest = stagesForView(stages, 'longest').filter((x) => (x.durationMs ?? 0) > 0).slice(0, 5);
  const cmp = commitComparison(report, status.provenance);
  const link = (label: string, href: string) => (
    <Pressable key={label} accessibilityRole="link" accessibilityLabel={`${label}, opens in browser`} onPress={() => openUrl(href)} hitSlop={8} style={{ minHeight: 44, justifyContent: 'center' }}>
      <Text style={{ fontFamily: mono, fontSize: 12, color: t.ink, textDecorationLine: 'underline' }}>{label} ↗</Text>
    </Pressable>
  );
  const h = (text: string) => <Text accessibilityRole="header" style={{ marginTop: 18, fontFamily: mono, fontSize: 11.5, letterSpacing: 2, textTransform: 'uppercase', color: t.text2 }}>{text}</Text>;

  return (
    <View style={{ marginTop: 14 }}>
      <Text maxFontSizeMultiplier={maxScale.body} style={{ fontSize: 13.5, lineHeight: 20, color: t.text3 }}>Published by the Jenkins pipeline to GitHub commit statuses for the commit it tested. Kept separate from GitHub Actions: the counts are never added together.</Text>
      <Text accessibilityRole="header" style={{ marginTop: 14, fontFamily: 'Georgia', fontSize: 19, color: t.ink }}>{`Build #${report.build} · ${STATUS_LABELS[report.state]}`}</Text>
      <Text style={{ marginTop: 4, fontFamily: mono, fontSize: 12, lineHeight: 18, color: t.text2 }}>
        {report.sha ? `${report.sha.slice(0, 7)} · ` : ''}{report.finishedAt ? `Completed ${formatWhen(report.finishedAt)}` : 'Not completed'}{formatDuration(report.durationMs) ? ` · ${formatDuration(report.durationMs)}` : ''}
      </Text>
      <Text style={{ marginTop: 2, fontFamily: mono, fontSize: 12, color: t.text2 }}>Last verified {formatWhen(status.fetchedAt)}</Text>

      {h('Commit provenance')}
      <Text maxFontSizeMultiplier={maxScale.body} style={{ marginTop: 6, fontSize: 13.5, lineHeight: 20, color: cmp.onMaster ? t.live : t.text3 }}>{`${cmp.scope.label}. ${cmp.scope.deployedLabel}.`}</Text>
      {cmp.rows.map((r) => (
        <View key={r.key} accessible accessibilityLabel={`${r.label}: ${r.commit?.shortSha ?? 'not confirmed'}. ${matchText(r)}`} style={{ paddingVertical: 7, flexDirection: 'row', justifyContent: 'space-between', gap: 10 }}>
          <Text importantForAccessibility="no" maxFontSizeMultiplier={maxScale.body} style={{ flex: 1, fontSize: 13.5, color: t.ink }}>{r.label}</Text>
          <Text importantForAccessibility="no" style={{ fontFamily: mono, fontSize: 12, color: t.text2 }}>{`${r.commit?.shortSha ?? 'unknown'} · ${matchText(r)}`}</Text>
        </View>
      ))}
      <Text style={{ fontSize: 12, lineHeight: 18, color: t.text2 }}>{`Result age: ${cmp.age ?? 'unknown'}. Age is reported separately from whether the commits match.`}</Text>

      {overall ? (
        <>
          {h('Tests')}
          <View style={{ marginTop: 10, flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <Ring value={incomplete ? null : overall.rate} label="Overall pass rate" />
            <Text maxFontSizeMultiplier={maxScale.caption} style={{ flex: 1, fontSize: 12.5, lineHeight: 18, color: t.text2 }}>{incomplete ? 'A mandatory report was missing, so this build has no complete pass rate.' : overall.rate === null ? 'No test executed, so there is no pass rate.' : RULE}</Text>
          </View>
          <View style={{ marginTop: 12, flexDirection: 'row', flexWrap: 'wrap', gap: 8 }} accessibilityLabel={`Test counts, ${counts} of ${overall.total} shown`}>
            <Counter label="Total" value={overall.total} />
            <Counter label="Passed" value={overall.segments[0].value} />
            <Counter label="Failed" value={overall.segments[1].value} />
            <Counter label="Skipped" value={overall.segments[2].value} />
          </View>
          {incomplete ? <Text style={{ marginTop: 10, fontSize: 13, lineHeight: 19, color: t.dark ? '#f2c46b' : '#8a5a00' }}>Incomplete report: a mandatory test report was missing or invalid, so these totals are partial and the build is not passing.</Text> : null}

          {h('Pass rate by suite')}
          {rows.map((r) => (
            <View key={r.key} accessible accessibilityLabel={`${r.label}: ${r.rate === null ? 'unavailable' : `${r.rate}%`}. ${r.total > 0 ? `${r.passed} passed, ${r.failed} failed, ${r.skipped} skipped.` : ''} ${r.note ?? ''}`} style={{ paddingVertical: 9, borderTopWidth: 1, borderTopColor: t.line, gap: 5 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text importantForAccessibility="no" maxFontSizeMultiplier={maxScale.body} style={{ fontSize: 14, color: r.rate === null ? t.text2 : t.ink }}>{r.label}</Text>
                <Text importantForAccessibility="no" style={{ fontFamily: mono, fontSize: 13, color: r.rate === null ? t.text2 : t.ink }}>{r.rate === null ? 'Unavailable' : `${r.rate}%`}</Text>
              </View>
              <Bar value={r.rate ?? null} />
              {r.total > 0 ? <Text importantForAccessibility="no" style={{ fontFamily: mono, fontSize: 11.5, color: t.text2 }}>{r.passed} passed · {r.failed} failed · {r.skipped} skipped</Text> : null}
              {r.note ? <Text importantForAccessibility="no" style={{ fontSize: 12, color: t.dark ? '#f2c46b' : '#8a5a00' }}>{r.note}</Text> : null}
            </View>
          ))}
        </>
      ) : <Text style={{ marginTop: 14, fontSize: 14, color: t.text2 }}>Test results were not published for this build.</Text>}

      {metrics.length ? (
        <>
          {h('Code coverage')}
          {metrics.map(([label, value]) => (
            <View key={label} accessible accessibilityLabel={`${label} coverage ${value}%`} style={{ paddingVertical: 8, gap: 5 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text importantForAccessibility="no" style={{ fontSize: 14, color: t.ink }}>{label}</Text>
                <Text importantForAccessibility="no" style={{ fontFamily: mono, fontSize: 13, color: t.ink }}>{value}%</Text>
              </View>
              <Bar value={value} />
            </View>
          ))}
        </>
      ) : null}

      {stages.length ? (
        <>
          {h('Pipeline stages')}
          <View style={{ marginTop: 6 }}>{stages.map((s) => <StageRow key={s.id} stage={s} report={report} />)}</View>
        </>
      ) : null}

      {longest.length ? (
        <>
          {h('Longest stages')}
          {longest.map((x) => (
            <View key={x.id} accessible accessibilityLabel={`${x.label}: ${formatDuration(x.durationMs)}`} style={{ paddingVertical: 6, flexDirection: 'row', justifyContent: 'space-between', gap: 10 }}>
              <Text importantForAccessibility="no" style={{ flex: 1, fontSize: 13.5, color: t.ink }}>{x.label}</Text>
              <Text importantForAccessibility="no" style={{ fontFamily: mono, fontSize: 12, color: t.text2 }}>{formatDuration(x.durationMs)}</Text>
            </View>
          ))}
        </>
      ) : null}

      <View style={{ marginTop: 10 }}>
        {report.evidenceUrl ? link('Tested commit on GitHub', report.evidenceUrl) : null}
        {report.sha ? link('Jenkinsfile at that commit', `${REPO_URL}/blob/${report.sha}/Jenkinsfile`) : null}
      </View>
    </View>
  );
}
