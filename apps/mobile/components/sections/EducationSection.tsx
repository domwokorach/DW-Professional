import { Text, View } from 'react-native';
import EducationCard from '~/components/education/EducationCard';
import { Body, H2, SectionTag } from '~/components/ui';
import { certificationGroups, education } from '~/lib/data';
import { mono, useTheme } from '~/theme';

export function EducationSection() {
  const t = useTheme();
  return (
    <View>
      <SectionTag num="06" label="EDUCATION" />
      <H2 em="qualifications.">{'Education & '}</H2>
      <View style={{ gap: 24, marginTop: 20 }}>
        {education.map((e) => <EducationCard key={e.start.iso} item={e} />)}
        <View style={{ gap: 8, borderTopWidth: 1, borderTopColor: t.line, paddingTop: 20 }}>
          <Text accessibilityRole="header" style={{ fontFamily: mono, fontSize: 11, letterSpacing: 0.3, color: t.text2 }}>CERTIFICATIONS</Text>
          {certificationGroups.map((g) => <Body key={g.issuer}><Text style={{ fontWeight: '700', color: t.ink }}>{g.issuer}: </Text>{g.items.join(', ')}</Body>)}
        </View>
      </View>
    </View>
  );
}
