import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Animated, { FadeIn, FadeOut, LinearTransition, ReduceMotion } from 'react-native-reanimated';
import { featuredProjects, hostOf, type FeaturedProject } from '@/data/featured-projects';
import { Body } from '~/components/ui';
import { localImages } from '~/lib/images';
import { openUrl } from '~/lib/links';
import { mono, spring, timing, useTheme } from '~/theme';

const rm = ReduceMotion.System;

function Mockup({ project, device }: { project: FeaturedProject; device: 'desktop' | 'mobile' }) {
  const t = useTheme();
  const path = project.screenshots[device];
  const source = path ? localImages[path] : undefined;
  const aspect = device === 'desktop' ? 1440 / 900 : 780 / 1688;
  return (
    <View style={[styles.browser, { borderColor: t.line, backgroundColor: t.cream2 }, device === 'mobile' && { width: '62%', alignSelf: 'center' }]}>
      <View style={[styles.bar, { borderBottomColor: t.line }]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <View style={styles.dots}>{[0, 1, 2].map((i) => <View key={i} style={[styles.dot, { backgroundColor: t.line }]} />)}</View>
        <Text numberOfLines={1} style={[styles.url, { color: t.text2 }]}>{hostOf(project.url)}</Text>
      </View>
      <View style={{ aspectRatio: aspect, backgroundColor: t.cream2, overflow: 'hidden' }}>
        {source ? (
          <Image source={source} contentFit="cover" contentPosition="top" style={StyleSheet.absoluteFill} accessibilityLabel={`${device === 'desktop' ? 'Desktop' : 'Mobile'} screenshot of ${project.title}`} />
        ) : (
          <View style={styles.missing} accessible accessibilityLabel={`${project.title} preview unavailable`}>
            <Text style={{ color: t.ink, fontWeight: '600', fontSize: 13 }}>Preview unavailable.</Text>
            <Text style={{ color: t.text2, fontSize: 12 }}>Open the live project to view it.</Text>
          </View>
        )}
      </View>
    </View>
  );
}

function Action({ label, onPress, primary, hint }: { label: string; onPress: () => void; primary?: boolean; hint?: string }) {
  const t = useTheme();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityHint={hint} onPress={onPress} style={[styles.btn, { borderColor: primary ? t.ink : t.line, backgroundColor: primary ? t.ink : 'transparent' }]}>
      <Text style={{ fontFamily: mono, fontSize: 12, letterSpacing: 0.5, color: primary ? t.onInk : t.ink }}>{label}</Text>
    </Pressable>
  );
}

function Card({ project, width }: { project: FeaturedProject; width: number }) {
  const t = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <Animated.View layout={LinearTransition.springify().stiffness(spring.gentle.stiffness).damping(spring.gentle.damping).reduceMotion(rm)} style={[styles.card, { width, borderColor: t.line, backgroundColor: t.cream2 }]}>
      <Mockup project={project} device="desktop" />
      <Text style={[styles.cat, { color: t.text2 }]}>{project.category.toUpperCase()}</Text>
      <Text accessibilityRole="header" style={[styles.title, { color: t.ink }]}>{project.title}</Text>
      <Body>{project.description}</Body>
      {open ? (
        <Animated.View entering={FadeIn.duration(timing.base).reduceMotion(rm)} exiting={FadeOut.duration(timing.fast).reduceMotion(rm)}>
          <Mockup project={project} device="mobile" />
        </Animated.View>
      ) : null}
      <View style={styles.actions}>
        <Action label={open ? 'Close' : 'Preview'} primary={!open} hint={open ? undefined : `Shows the mobile view of ${project.title}`} onPress={() => setOpen((v) => !v)} />
        <Action label="View Live Project" primary={open} hint="Opens in your browser" onPress={() => openUrl(project.url)} />
      </View>
    </Animated.View>
  );
}

/** Swipeable, paged gallery of the live projects (native counterpart of the website's expanding cards). */
export default function FeaturedProjects() {
  const t = useTheme();
  const { width: screen } = useWindowDimensions();
  const [page, setPage] = useState(0);
  const cardWidth = Math.min(screen - 56, 420);
  const step = cardWidth + 12;
  return (
    <View style={{ gap: 10 }} accessibilityLabel="Featured project previews">
      <Text style={[styles.cat, { color: t.text2 }]}>FEATURED PROJECT PREVIEWS</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={step}
        decelerationRate="fast"
        contentContainerStyle={{ gap: 12, paddingRight: 8 }}
        onMomentumScrollEnd={(e) => setPage(Math.round(e.nativeEvent.contentOffset.x / step))}
      >
        {featuredProjects.map((p) => <Card key={p.id} project={p} width={cardWidth} />)}
      </ScrollView>
      <Text accessibilityLiveRegion="polite" style={[styles.count, { color: t.text2 }]}>{page + 1} / {featuredProjects.length}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: 10, padding: 12, borderRadius: 18, borderWidth: 1 },
  browser: { borderWidth: 1, borderRadius: 12, overflow: 'hidden' },
  bar: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 10, paddingVertical: 6, borderBottomWidth: 1 },
  dots: { flexDirection: 'row', gap: 4 },
  dot: { width: 7, height: 7, borderRadius: 4 },
  url: { flex: 1, fontFamily: mono, fontSize: 10 },
  missing: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 4, padding: 12 },
  cat: { fontFamily: mono, fontSize: 10.5, letterSpacing: 0.8 },
  title: { fontSize: 17, fontWeight: '700', letterSpacing: -0.3 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingTop: 4 },
  btn: { minHeight: 44, paddingHorizontal: 16, borderRadius: 999, borderWidth: 1, justifyContent: 'center' },
  count: { fontFamily: mono, fontSize: 11, textAlign: 'center' },
});
