import type { ReactNode } from 'react';
import { Text, View } from 'react-native';
import ScrollReveal from '~/components/animations/ScrollReveal';
import ExperienceCard from '~/components/experience/ExperienceCard';
import { H2, SectionTag } from '~/components/ui';
import { earlierExperience, experience } from '~/lib/data';
import { mono, useTheme } from '~/theme';

const AXIS = 14;

/** Single-column timeline: axis on the left, a dot per entry that reveals with its card, cards arrive from the right. */
function Timeline({ children }: { children: ReactNode }) {
  const t = useTheme();
  return (
    <View style={{ marginTop: 20, paddingLeft: AXIS + 18 }}>
      <View pointerEvents="none" style={{ position: 'absolute', left: AXIS / 2 - 1, top: 0, bottom: 0, width: 2, backgroundColor: t.line }} />
      {children}
    </View>
  );
}

function TimelineItem({ children }: { children: ReactNode }) {
  const t = useTheme();
  return (
    <View style={{ marginBottom: 24 }}>
      <ScrollReveal variant="fade" style={{ position: 'absolute', left: -(AXIS + 18), top: 6, width: AXIS, height: AXIS }}>
        <View importantForAccessibility="no-hide-descendants" accessibilityElementsHidden style={{ width: AXIS, height: AXIS, borderRadius: AXIS / 2, borderWidth: 2, borderColor: t.ink, backgroundColor: t.card }} />
      </ScrollReveal>
      {children}
    </View>
  );
}

export function ExperienceSection() {
  const t = useTheme();
  return (
    <View>
      <SectionTag num="05" label="EXPERIENCE" />
      <H2 em="experience.">{'Professional '}</H2>
      <Timeline>
        {experience.map((entry) => {
          if (!('roles' in entry)) return <TimelineItem key={`${entry.title}-${entry.start.iso}`}><ExperienceCard role={entry} variant="left" /></TimelineItem>;
          const range = `${entry.start.label} – ${entry.end?.label ?? 'Present'}`;
          return (
            <TimelineItem key={entry.employer}><View style={{ gap: 16 }}>
              <View accessible accessibilityRole="header" accessibilityLabel={`${entry.employer}, ${range}`} style={{ gap: 3 }}>
                <Text style={{ fontFamily: mono, fontSize: 11, letterSpacing: 0.3, color: t.text2 }}>{range}</Text>
                <Text style={{ fontSize: 20, fontWeight: '700', letterSpacing: -0.4, color: t.ink }}>{entry.employer}</Text>
              </View>
              {entry.roles.map((role) => <ExperienceCard key={role.start.iso} role={role} employer={entry.employer} nested variant="left" />)}
            </View></TimelineItem>
          );
        })}
      </Timeline>
      <Text accessibilityRole="header" style={{ marginTop: 40, fontFamily: mono, fontSize: 12, fontWeight: '700', letterSpacing: 1.4, color: t.text2 }}>EARLIER EXPERIENCE</Text>
      <Timeline>
        {earlierExperience.map((role) => <TimelineItem key={role.start.iso}><ExperienceCard role={role} variant="left" /></TimelineItem>)}
      </Timeline>
    </View>
  );
}
