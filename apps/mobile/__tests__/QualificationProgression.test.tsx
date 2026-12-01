import { fireEvent, screen } from '@testing-library/react-native';
import QualificationProgression from '~/components/education/QualificationProgression';
import { educationStages, previewMeta } from '@/data/experience-previews';
import { renderApp } from '../test-support/render';

describe('QualificationProgression', () => {
  it('is collapsed by default and labelled as illustrative', async () => {
    await renderApp(<QualificationProgression />);
    const head = screen.getByRole('button', { name: /illustrative/i });
    expect(head.props.accessibilityState).toMatchObject({ expanded: false });
    expect(screen.queryByText(previewMeta.education.disclaimer)).toBeNull();
  });

  it('shows all three qualifications with their exact grades, in order, once expanded', async () => {
    await renderApp(<QualificationProgression />);
    await fireEvent.press(screen.getByRole('button', { name: /illustrative/i }));
    expect(screen.getByText(previewMeta.education.disclaimer)).toBeTruthy();
    const labels = educationStages.map((s) => `${s.title}, ${s.grade} (${s.code})`);
    expect(labels).toEqual(['GNVQ, Merit (M)', 'BTEC First Diploma, Merit (M)', 'BTEC National Diploma, Merit, Merit, Pass (MMP)']);
    for (const l of labels) expect(screen.getByRole('button', { name: l })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Replay' })).toBeTruthy();
  });

  it('expands a qualification card to its institution and years', async () => {
    await renderApp(<QualificationProgression />);
    await fireEvent.press(screen.getByRole('button', { name: /illustrative/i }));
    const card = screen.getByRole('button', { name: /^GNVQ,/ });
    await fireEvent.press(card);
    expect(screen.getByRole('button', { name: /^GNVQ,/ }).props.accessibilityState).toMatchObject({ expanded: true });
    expect(screen.getByText(/Hammersmith & West London College, 2005–2009\./)).toBeTruthy();
  });
});
