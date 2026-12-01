import { StyleSheet, Text, View } from 'react-native';
import type { CareerRole } from '@/types';
import { previewForRole, roleKey } from '@/data/experience-previews';
import { Body } from '~/components/ui';
import { mono, useTheme } from '~/theme';
import EngineeringTerminal from '~/components/experience/EngineeringTerminal';
import LearningWorkspace from '~/components/experience/LearningWorkspace';
import FeaturedProjects from '~/components/experience/FeaturedProjects';
import { FEATURED_ROLE_KEY } from '@/data/featured-projects';
import ScrollReveal, { type ScrollRevealVariant } from '~/components/animations/ScrollReveal';

/** One position: dates, title, organisation and location, then its bullets. `nested` marks a role inside an employer group. */
export default function ExperienceCard({ role, nested, variant, employer }: { role: CareerRole; nested?: boolean; variant?: ScrollRevealVariant; employer?: string }) {
  const t = useTheme();
  const range = `${role.start.label} – ${role.end?.label ?? 'Present'}`;
  const meta = [role.organisation, role.location].filter(Boolean).join(' · ');
  return (
    <ScrollReveal variant={variant} style={[styles.role, nested ? { borderLeftWidth: 1, borderLeftColor: t.line, paddingLeft: 14 } : { borderTopWidth: 1, borderTopColor: t.line, paddingTop: 20 }]}>
      <View accessible accessibilityRole="header" accessibilityLabel={`${role.title}, ${meta}, ${range}`} style={{ gap: 3 }}>
        <Text style={[styles.dates, { color: t.text2 }]}>{range}</Text>
        <Text style={[nested ? styles.nestedTitle : styles.title, { color: t.ink }]}>{role.title}</Text>
        <Text style={[styles.meta, { color: t.text2 }]}>{meta}</Text>
      </View>
      <View style={{ gap: 8 }}>
        {role.bullets.map((line) => (
          <View key={line} style={styles.bullet}>
            <Text style={{ color: t.ink }}>•</Text>
            <Body style={{ flex: 1 }}>{line}</Body>
          </View>
        ))}
        {role.achievements ? <Body><Text style={{ fontWeight: '700', color: t.ink }}>Achievements: </Text>{role.achievements}</Body> : null}
        {role.achievements && `${role.organisation ?? employer}|${role.title}` === FEATURED_ROLE_KEY ? <FeaturedProjects /> : null}
        {previewForRole[roleKey(role, employer)] === 'terminal' ? <EngineeringTerminal /> : null}
        {previewForRole[roleKey(role, employer)] === 'learning' ? <LearningWorkspace /> : null}
      </View>
    </ScrollReveal>
  );
}

const styles = StyleSheet.create({
  role: { gap: 12 },
  dates: { fontFamily: mono, fontSize: 11, letterSpacing: 0.3 },
  title: { fontSize: 20, fontWeight: '700', letterSpacing: -0.4 },
  nestedTitle: { fontSize: 17, fontWeight: '700', letterSpacing: -0.3 },
  meta: { fontFamily: mono, fontSize: 11, letterSpacing: 0.3 },
  bullet: { flexDirection: 'row', gap: 10 },
});
