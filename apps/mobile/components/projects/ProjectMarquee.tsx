import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { AppState, LayoutChangeEvent, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { cancelAnimation, Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import type { Project } from '@/types';
import { buildMarqueeColumns, marqueeConfig } from '@/components/projects/marquee-config';
import { localImages } from '~/lib/images';
import { mono, useTheme } from '~/theme';

const TILE_W = 150;
const TILE_GAP = 14;
const COLUMNS = 3; // phones: fewer columns than the web's four

function Column({ tiles, even, paused, reduced, activeId, border }: { tiles: ReturnType<typeof buildMarqueeColumns>[number]; even: boolean; paused: boolean; reduced: boolean; activeId: string; border: string }) {
  const y = useSharedValue(0);
  const travel = marqueeConfig.travelPx * 0.6;
  const half = (even ? marqueeConfig.durations.even : marqueeConfig.durations.odd) * 1000;
  useEffect(() => {
    if (paused || reduced) {
      cancelAnimation(y);
      return;
    }
    // Alternate directions between columns, easing back and forth like the web's CSS keyframes.
    y.value = even ? -travel : travel;
    y.value = withRepeat(withTiming(even ? travel : -travel, { duration: half, easing: Easing.inOut(Easing.quad) }), -1, true);
    return () => cancelAnimation(y);
  }, [paused, reduced, even, half, travel, y]);
  const style = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }));
  return (
    <Animated.View style={[{ gap: TILE_GAP }, style]}>
      {tiles.map((t) => (
        <Image
          key={t.key}
          source={localImages[t.src]}
          contentFit="cover"
          style={{ width: TILE_W, aspectRatio: t.width / t.height, borderRadius: 14, borderWidth: t.projectId === activeId ? 2 : StyleSheet.hairlineWidth, borderColor: t.projectId === activeId ? border : 'rgba(0,0,0,0.15)', opacity: t.projectId === activeId ? 1 : 0.55 }}
        />
      ))}
    </Animated.View>
  );
}

/**
 * Native counterpart of the web's 3D marquee: tilted columns of real project screenshots drifting in alternating
 * directions on the UI thread. Decorative (hidden from screen readers); pauses on request, when the app leaves the
 * foreground and under Reduce Motion, where it becomes a static tilted grid.
 */
export default function ProjectMarquee({ projects, activeId, paused: userPaused }: { projects: Project[]; activeId: string; paused: boolean }) {
  const t = useTheme();
  const reduced = useReducedMotion();
  const [foreground, setForeground] = useState(AppState.currentState === 'active');
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => setForeground(s === 'active'));
    return () => sub.remove();
  }, []);
  const columns = buildMarqueeColumns(projects, COLUMNS, 6);
  if (!columns.length) return null;
  const onLayout = (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width);
  const paused = userPaused || !foreground;
  return (
    <View
      onLayout={onLayout}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{ height: 300, overflow: 'hidden', borderRadius: 16, borderWidth: StyleSheet.hairlineWidth, borderColor: t.line, backgroundColor: t.cream2, alignItems: 'center', justifyContent: 'center' }}
    >
      {width > 0 ? (
        <View style={{ flexDirection: 'row', gap: TILE_GAP, transform: [{ perspective: marqueeConfig.perspectivePx }, { rotateX: `${marqueeConfig.tiltMobile.rotateX}deg` }, { rotateZ: `${marqueeConfig.tiltMobile.rotateZ}deg` }] }}>
          {columns.map((tiles, c) => <Column key={c} tiles={tiles} even={c % 2 === 0} paused={paused} reduced={reduced} activeId={activeId} border={t.accent} />)}
        </View>
      ) : null}
    </View>
  );
}

export function MarqueeInfo({ projects, index, paused, onSelect, onTogglePause }: { projects: Project[]; index: number; paused: boolean; onSelect: (i: number) => void; onTogglePause: () => void }) {
  const t = useTheme();
  const p = projects[index];
  return (
    <View style={{ gap: 6, marginTop: 14 }}>
      <Text accessibilityLiveRegion="polite" style={{ color: t.text2, fontFamily: mono, fontSize: 11, letterSpacing: 1.6, textTransform: 'uppercase' }}>
        Project {index + 1} of {projects.length}
      </Text>
      <Text accessibilityRole="header" style={{ color: t.ink, fontSize: 22, fontWeight: '700' }}>{p.title}</Text>
      <Text style={{ color: t.text3, fontSize: 15 }}>{p.category}{p.url ? ' · Live' : ''}</Text>
      {p.headline ? <Text style={{ color: t.text3, fontSize: 15, lineHeight: 22 }}>{p.headline}</Text> : null}
      <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', marginTop: 4 }}>
        {projects.map((q, i) => (
          <Pressable key={q.id} onPress={() => onSelect(i)} accessibilityRole="button" accessibilityLabel={`Show project ${i + 1} of ${projects.length}: ${q.title}`} accessibilityState={{ selected: i === index }} style={{ width: 32, height: 44, alignItems: 'center', justifyContent: 'center' }}>
            <View style={{ width: i === index ? 20 : 8, height: 8, borderRadius: 4, backgroundColor: i === index ? t.ink : t.line }} />
          </Pressable>
        ))}
        <Pressable onPress={onTogglePause} accessibilityRole="button" accessibilityLabel={paused ? 'Resume screenshot animation' : 'Pause screenshot animation'} style={{ minHeight: 44, justifyContent: 'center', paddingHorizontal: 12, marginLeft: 'auto' }}>
          <Text style={{ color: t.ink, fontSize: 14, fontWeight: '600' }}>{paused ? 'Resume' : 'Pause'}</Text>
        </Pressable>
      </View>
    </View>
  );
}
