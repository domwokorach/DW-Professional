import { useEffect, useState } from 'react';
import { AccessibilityInfo, AppState, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { cancelAnimation, FadeInRight, FadeOutLeft, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { LEARNING_SCENE_TICKS, LEARNING_TICK_MS, learningPhases, learningSceneAt, learningScenes, learningTotal, previewMeta, typedLines } from '@/data/experience-previews';
import { mono, useTheme } from '~/theme';

/**
 * Native equivalent of the website's LearningWorkspacePreview: the same sample script (`@/data/experience-previews`)
 * as plain React Native views, with Reanimated for the cursor and the scene slide. It starts when expanded, pauses in
 * the background, and shows a finished scene under Reduce Motion. Sample output only; nothing is executed.
 */
export default function LearningWorkspace() {
  const t = useTheme();
  const [open, setOpen] = useState(false);
  const [tick, setTick] = useState(0);
  const [active, setActive] = useState(AppState.currentState === 'active');
  const [reduced, setReduced] = useState(false);
  const blink = useSharedValue(1);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduced);
    const motion = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced);
    const app = AppState.addEventListener('change', (s) => setActive(s === 'active'));
    return () => { motion.remove(); app.remove(); };
  }, []);

  const running = open && active && !reduced && tick < learningTotal;
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setTick((v) => Math.min(learningTotal, v + 1)), LEARNING_TICK_MS);
    return () => clearInterval(id);
  }, [running]);
  useEffect(() => {
    if (running) blink.value = withRepeat(withTiming(0, { duration: 500 }), -1, true);
    else { cancelAnimation(blink); blink.value = 1; }
  }, [running, blink]);
  const cursor = useAnimatedStyle(() => ({ opacity: blink.value }));

  const index = learningSceneAt(tick);
  const scene = learningScenes[index];
  const p = reduced ? { source: 1, result: 1, command: 1, output: 1 } : learningPhases(tick - index * LEARNING_SCENE_TICKS);
  const code = typedLines(scene.source.lines, p.source);
  const result = typedLines(scene.result.lines, p.result);
  const pick = (i: number) => setTick(i * LEARNING_SCENE_TICKS);
  const enter = reduced ? undefined : FadeInRight.duration(350);
  const exit = reduced ? undefined : FadeOutLeft.duration(250);

  return (
    <View style={[styles.wrap, { borderColor: t.line }]}>
      <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }} accessibilityLabel={`${previewMeta.learning.title}, illustrative. ${open ? 'Collapse' : 'Expand'}`} onPress={() => setOpen(!open)} style={styles.head}>
        <Text style={{ color: t.ink, fontWeight: '600', flex: 1 }}>{previewMeta.learning.title}</Text>
        <Text style={{ color: t.text2, fontFamily: mono, fontSize: 10 }}>SIMULATED</Text>
      </Pressable>
      {open && (
        <View style={{ gap: 10, padding: 12, paddingTop: 0 }}>
          <Text style={{ color: t.text2, fontSize: 12 }}>{previewMeta.learning.disclaimer}</Text>
          <View style={styles.row} accessibilityRole="radiogroup">
            {learningScenes.map((s, i) => (
              <Pressable key={s.id} accessibilityRole="radio" accessibilityState={{ checked: i === index }} onPress={() => pick(i)} style={[styles.btn, { borderColor: i === index ? t.accent : t.line }]}>
                <Text style={{ color: t.ink, fontSize: 12 }}>{s.label}</Text>
              </Pressable>
            ))}
          </View>
          <Animated.View key={scene.id} entering={enter} exiting={exit} style={{ gap: 8 }}
            accessible accessibilityLabel={`${scene.label}: ${scene.source.file}, then ${scene.result.title.toLowerCase()}. Sample output only.`}>
            <View style={styles.code}>
              <Text importantForAccessibility="no" style={styles.file}>{scene.source.file}</Text>
              {code.map((line, i) => <Text key={i} importantForAccessibility="no" style={styles.line}>{line || ' '}</Text>)}
              {p.source < 1 && !reduced ? <Animated.View style={[styles.cursor, cursor]} /> : null}
            </View>
            <View style={[styles.result, { borderColor: t.line }]}>
              <Text importantForAccessibility="no" style={{ color: t.text2, fontFamily: mono, fontSize: 10.5 }}>{scene.result.title}</Text>
              {result.map((line, i) => <Text key={i} importantForAccessibility="no" style={{ color: t.ink, fontFamily: mono, fontSize: 11.5 }}>{scene.id === 'testing' && line ? `✓ ${line}` : line || ' '}</Text>)}
            </View>
            <View style={styles.code}>
              <Text importantForAccessibility="no" style={styles.line}><Text style={{ color: '#d8ba80' }}>$ </Text>{scene.command.slice(0, Math.ceil(scene.command.length * p.command))}</Text>
              {scene.output.map((o, i) => p.output > i / scene.output.length ? <Text key={o.text} importantForAccessibility="no" style={[styles.line, { color: o.tone === 'ok' ? '#7ee0a1' : '#9fb4d8' }]}>{o.tone === 'ok' ? '✓ ' : ''}{o.text}</Text> : null)}
            </View>
          </Animated.View>
          <View style={styles.row}>
            <Pressable accessibilityRole="button" accessibilityLabel="Replay" onPress={() => setTick(0)} disabled={reduced} accessibilityState={{ disabled: reduced }} style={[styles.btn, { borderColor: t.line, opacity: reduced ? 0.45 : 1 }]}>
              <Text style={{ color: t.ink, fontSize: 12 }}>Replay</Text>
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: 8, borderWidth: 1, borderRadius: 12, overflow: 'hidden' },
  head: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, minHeight: 44 },
  code: { padding: 10, borderRadius: 10, backgroundColor: '#12111f', minHeight: 64 },
  file: { color: '#9a97b8', fontFamily: mono, fontSize: 10.5, marginBottom: 4 },
  line: { color: '#e8e6f5', fontFamily: mono, fontSize: 11.5, lineHeight: 18 },
  result: { padding: 10, borderWidth: 1, borderRadius: 10, minHeight: 90 },
  cursor: { width: 7, height: 13, backgroundColor: '#d8ba80' },
  row: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  btn: { minHeight: 44, minWidth: 44, paddingHorizontal: 14, justifyContent: 'center', borderWidth: 1, borderRadius: 8 },
});
