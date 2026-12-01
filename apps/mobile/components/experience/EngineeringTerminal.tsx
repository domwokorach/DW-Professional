import type * as React from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, AppState, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { cancelAnimation, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { previewMeta, terminalFrame, terminalScript, terminalTimeline, TERMINAL_TICK_MS } from '@/data/experience-previews';
import { mono, useTheme } from '~/theme';

const TONES = { ok: '#7ee0a1', warn: '#f0c46a', info: '#9fb4d8' } as const;
const TOTAL = terminalTimeline.total + 10;

/**
 * Native equivalent of the website's EngineeringTerminal. Same simulated script (`@/data/experience-previews`),
 * plain React Native views and Reanimated for the cursor; no web-only Aceternity code is imported. It starts only
 * when the visitor expands it, pauses in the background, and shows the full transcript at once under Reduce Motion.
 */
export default function EngineeringTerminal() {
  const t = useTheme();
  const [open, setOpen] = useState(false);
  const [tick, setTick] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [active, setActive] = useState(AppState.currentState === 'active');
  const [reduced, setReduced] = useState(false);
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const blink = useSharedValue(1);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduced);
    const motion = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced);
    const app = AppState.addEventListener('change', (s) => setActive(s === 'active'));
    return () => { motion.remove(); app.remove(); };
  }, []);

  const frameTick = reduced ? TOTAL : tick;
  const running = open && playing && active && !reduced && tick < TOTAL;
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setTick((v) => Math.min(TOTAL, v + 1)), TERMINAL_TICK_MS);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (running) blink.value = withRepeat(withTiming(0, { duration: 500 }), -1, true);
    else { cancelAnimation(blink); blink.value = 1; }
  }, [running, blink]);
  const cursor = useAnimatedStyle(() => ({ opacity: blink.value }));

  const replay = useCallback(() => { setTick(0); setPlaying(true); }, []);
  const reset = useCallback(() => { setTick(0); setPlaying(false); }, []);
  const frame = terminalFrame(frameTick);
  const button = (label: string, onPress: () => void, disabled = false) => (
    <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled }} disabled={disabled} onPress={onPress} style={[styles.btn, { borderColor: t.line, opacity: disabled ? 0.45 : 1 }]}>
      <Text style={{ color: t.ink, fontSize: 12 }}>{label}</Text>
    </Pressable>
  );

  return (
    <View style={[styles.wrap, { borderColor: t.line }]}>
      <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }} accessibilityLabel={`${previewMeta.terminal.title}, simulated. ${open ? 'Collapse' : 'Expand'}`} onPress={() => setOpen(!open)} style={styles.head}>
        <Text style={{ color: t.ink, fontWeight: '600', flex: 1 }}>{previewMeta.terminal.title}</Text>
        <Text style={{ color: t.text2, fontFamily: mono, fontSize: 10 }}>SIMULATED</Text>
      </Pressable>
      {open && (
        <View style={{ gap: 10, padding: 12, paddingTop: 0 }}>
          <Text style={{ color: t.text2, fontSize: 12 }}>{previewMeta.terminal.disclaimer}</Text>
          <ScrollView ref={scroll} style={styles.term} nestedScrollEnabled onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: false })}
            accessible accessibilityLabel={`Simulated terminal transcript: ${terminalScript.map((l) => l.text).join('. ')}`}>
            {frame.map(({ line, text, percent }, i) => (
              <Text key={i} importantForAccessibility="no" style={[styles.line, line.kind === 'out' && line.tone ? { color: TONES[line.tone] } : null]}>
                {line.kind === 'cmd' ? <Text><Text style={{ color: '#d8ba80' }}>$ </Text>{text}</Text> : line.kind === 'progress' ? `${text} ${'█'.repeat(Math.round(percent / 10))}${'░'.repeat(10 - Math.round(percent / 10))} ${percent}%` : `${line.tone === 'ok' ? '✓ ' : line.tone === 'warn' ? '⚠ ' : ''}${text}`}
              </Text>
            ))}
            <Animated.View style={[styles.cursor, cursor]} />
          </ScrollView>
          <View style={styles.row}>
            {button(running ? 'Pause' : 'Play', () => (tick >= TOTAL ? replay() : setPlaying(!playing)), reduced)}
            {button('Replay', replay, reduced)}
            {button('Reset', reset, reduced)}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: 8, borderWidth: 1, borderRadius: 12, overflow: 'hidden' },
  head: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, minHeight: 44 },
  term: { maxHeight: 240, padding: 10, borderRadius: 10, backgroundColor: '#12111f' },
  line: { color: '#e8e6f5', fontFamily: mono, fontSize: 11.5, lineHeight: 18 },
  cursor: { width: 7, height: 13, marginTop: 2, backgroundColor: '#d8ba80' },
  row: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  btn: { minHeight: 44, minWidth: 44, paddingHorizontal: 14, justifyContent: 'center', borderWidth: 1, borderRadius: 8 },
});
