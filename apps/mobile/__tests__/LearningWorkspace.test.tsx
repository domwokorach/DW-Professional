import { fireEvent, screen } from '@testing-library/react-native';
import LearningWorkspace from '~/components/experience/LearningWorkspace';
import { learningScenes, previewMeta } from '@/data/experience-previews';
import { renderApp } from '../test-support/render';

describe('LearningWorkspace', () => {
  it('is collapsed by default and labelled as illustrative', async () => {
    await renderApp(<LearningWorkspace />);
    const head = screen.getByRole('button', { name: /illustrative/i });
    expect(head.props.accessibilityState).toMatchObject({ expanded: false });
    expect(screen.queryByText(previewMeta.learning.disclaimer)).toBeNull();
  });

  it('expands to the disclaimer, four topics and a replay control, and switches topic', async () => {
    await renderApp(<LearningWorkspace />);
    await fireEvent.press(screen.getByRole('button', { name: /illustrative/i }));
    expect(screen.getByText(previewMeta.learning.disclaimer)).toBeTruthy();
    for (const s of learningScenes) expect(screen.getByRole('radio', { name: s.label })).toBeTruthy();
    await fireEvent.press(screen.getByRole('radio', { name: 'Testing' }));
    expect(screen.getByRole('radio', { name: 'Testing' }).props.accessibilityState).toMatchObject({ checked: true });
    expect(screen.getByRole('button', { name: 'Replay' })).toBeTruthy();
  });
});
