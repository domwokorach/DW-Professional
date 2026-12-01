import { useEffect, useState } from 'react';
import { AccessibilityInfo, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, useAnimatedStyle, useSharedValue, withDelay, withSpring, withTiming } from 'react-native-reanimated';
import { EDU_LINE_TICKS, EDU_STAGE_TICKS, EDU_TICK_MS, educationStages, previewMeta, type QualificationStage } from '@/data/experience-previews';
import { mono, useTheme } from '~/theme';

const LINE_MS = EDU_LINE_TICKS * EDU_TICK_MS;

function Stage({ stage, index, reduced }: { stage: QualificationStage; index: number; reduced: boolean }) {
  const t = useTheme();
  const [open, setOpen] = useState(false);
  const press = useSharedValue(1);
  const lift = useAnimatedStyle(() => ({ transform: [{ scale: press.value }] }));
  const enter = reduced ? undefined : FadeInDown.delay(LINE_MS + index * EDU_STAGE_TICKS * EDU_TICK_MS).springify().damping(18);
  return (
    <Animated.View entering={enter} style={styles.stage}>
      <View style={[styles.dot, { borderColor: t.accent, backgroundColor: t.card }]}><Text style={{ color: t.ink, fontFamily: mono, fontSize: 11 }}>{stage.step + 1}</Text></View>
      <Animated.View style={[styles.card, { borderColor: open ? t.accent : t.line }, lift]}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ expanded: open }}
          accessibilityLabel={`${stage.title}, ${stage.grade} (${stage.code})`}
          accessibilityHint={open ? 'Collapse details' : 'Expand details'}
          onPress={() => setOpen(!open)}
          onPressIn={() => { press.value = reduced ? 1 : withSpring(0.97); }}
          onPressOut={() => { press.value = reduced ? 1 : withSpring(1); }}
          style={styles.press}
        >
          <Text style={{ color: t.ink, fontSize: 15, fontWeight: '700' }}>{stage.title}</Text>
          <Text style={[styles.badge, { color: t.text2, borderColor: t.accent }]}>{stage.grade} ({stage.code})</Text>
        </Pressable>
        {open ? (
          <Animated.View entering={reduced ? undefined : FadeInDown.springify().damping(20)} style={{ paddingHorizontal: 12, paddingBottom: 12 }}>
            <Text style={{ color: t.text2, fontSize: 12 }}>{stage.institution}, {stage.years}.</Text>
            <Text style={{ color: t.text2, fontSize: 12 }}>Grade: {stage.grade}.</Text>
          </Animated.View>
        ) : null}
      </Animated.View>
    </Animated.View>
  );
}

/**
 * Native equivalent of the website's QualificationProgressionPreview: the same stages (`educationStages`, parsed from the
 * education record), a connector line that draws down the side, then each qualification springing in with its grade.
 * Replay re-mounts the list; Reduce Motion shows the finished state with no animation.
 */
export default function QualificationProgression() {
  const t = useTheme();
  const [reduced, setReduced] = useState(false);
  const [run, setRun] = useState(0);
  const [open, setOpen] = useState(false);
  const line = useSharedValue(0);
  const lineStyle = useAnimatedStyle(() => ({ transform: [{ scaleY: line.value }] }));

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduced);
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced);
    return () => sub.remove();
  }, []);
  useEffect(() => {
    line.value = reduced ? 1 : 0;
    if (open && !reduced) line.value = withDelay(60, withTiming(1, { duration: LINE_MS }));
  }, [open, reduced, run, line]);

  if (!educationStages.length) return null;
  return (
    <View style={[styles.wrap, { borderColor: t.line }]}>
      <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }} accessibilityLabel={`${previewMeta.education.title}, illustrative. ${open ? 'Collapse' : 'Expand'}`} onPress={() => setOpen(!open)} style={styles.head}>
        <Text style={{ color: t.ink, fontWeight: '600', flex: 1 }}>{previewMeta.education.title}</Text>
        <Text style={{ color: t.text2, fontFamily: mono, fontSize: 10 }}>SIMULATED</Text>
      </Pressable>
      {open ? (
        <View style={{ gap: 10, padding: 12, paddingTop: 0 }}>
          <Text style={{ color: t.text2, fontSize: 12 }}>{previewMeta.education.disclaimer}</Text>
          <View accessibilityLabel="Qualifications in order of progression" style={styles.track}>
            <Animated.View style={[styles.line, { backgroundColor: t.accent }, lineStyle]} />
            <View key={run} style={{ gap: 12 }}>
              {educationStages.map((s, i) => <Stage key={s.id} stage={s} index={i} reduced={reduced} />)}
            </View>
          </View>
          <View style={styles.row}>
            <Pressable accessibilityRole="button" accessibilityLabel="Replay" onPress={() => setRun(run + 1)} disabled={reduced} accessibilityState={{ disabled: reduced }} style={[styles.btn, { borderColor: t.line, opacity: reduced ? 0.45 : 1 }]}>
              <Text style={{ color: t.ink, fontSize: 12 }}>Replay</Text>
            </Pressable>
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: 8, borderWidth: 1, borderRadius: 12, overflow: 'hidden' },
  head: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, minHeight: 44 },
  track: { position: 'relative' },
  line: { position: 'absolute', left: 11, top: 12, bottom: 12, width: 2, borderRadius: 1, transformOrigin: 'top' },
  stage: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  dot: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, alignItems: 'center', justifyContent: 'center', marginTop: 10 },
  card: { flex: 1, borderWidth: 1, borderRadius: 12 },
  press: { padding: 12, gap: 6, minHeight: 44, alignItems: 'flex-start' },
  badge: { fontFamily: mono, fontSize: 11, paddingHorizontal: 8, paddingVertical: 2, borderWidth: 1, borderRadius: 99, overflow: 'hidden' },
  row: { flexDirection: 'row', gap: 8 },
  btn: { minHeight: 44, minWidth: 44, paddingHorizontal: 14, justifyContent: 'center', borderWidth: 1, borderRadius: 8 },
});
