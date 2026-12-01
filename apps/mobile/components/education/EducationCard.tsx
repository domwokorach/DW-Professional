import { StyleSheet, Text, View } from 'react-native';
import type { EducationEntry } from '@/types';
import { Body } from '~/components/ui';
import { mono, useTheme } from '~/theme';
import ScrollReveal from '~/components/animations/ScrollReveal';

export default function EducationCard({ item }: { item: EducationEntry }) {
  const t = useTheme();
  const range = `${item.start.label} – ${item.end.label}`;
  return (
    <ScrollReveal style={[styles.card, { borderTopColor: t.line }]}>
      <View accessible accessibilityRole="header" accessibilityLabel={`${item.institution}, ${range}`} style={{ gap: 3 }}>
        <Text style={[styles.meta, { color: t.text2 }]}>{range}</Text>
        <Text style={[styles.title, { color: t.ink }]}>{item.institution}</Text>
      </View>
      <View style={{ gap: 8 }}>
        {item.qualifications.map((line) => (
          <View key={line} style={styles.bullet}>
            <Text style={{ color: t.ink }}>•</Text>
            <Body style={{ flex: 1 }}>{line}</Body>
          </View>
        ))}
      </View>
    </ScrollReveal>
  );
}

const styles = StyleSheet.create({
  card: { gap: 12, borderTopWidth: 1, paddingTop: 20 },
  title: { fontSize: 20, fontWeight: '700', letterSpacing: -0.4 },
  meta: { fontFamily: mono, fontSize: 11, letterSpacing: 0.3 },
  bullet: { flexDirection: 'row', gap: 10 },
});
