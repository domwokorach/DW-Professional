import { fireEvent, screen } from '@testing-library/react-native';
import { Linking } from 'react-native';
import ProjectCard from '~/components/projects/ProjectCard';
import { projects } from '~/lib/data';
import { renderApp } from '../test-support/render';

const live = projects.find((p) => p.url)!;
const noUrl = projects.find((p) => !p.url)!;
const cardName = (title: string) => ({ name: new RegExp(title) });

describe('ProjectCard', () => {
  it('renders a button labelled with the title and category, collapsed by default', async () => {
    await renderApp(<ProjectCard project={live} />);
    const card = screen.getByRole('button', cardName(live.title));
    expect(card.props.accessibilityState).toMatchObject({ expanded: false });
    expect(screen.getByText(live.title)).toBeTruthy();
  });

  it('marks live projects and omits the badge for projects without a URL', async () => {
    const first = await renderApp(<ProjectCard project={live} />);
    expect(screen.getByText('LIVE')).toBeTruthy();
    await first.unmount();
    await renderApp(<ProjectCard project={noUrl} />);
    expect(screen.queryByText('LIVE')).toBeNull();
  });

  it('opens the details modal when pressed and reports the expanded state', async () => {
    await renderApp(<ProjectCard project={live} />);
    await fireEvent.press(screen.getByRole('button', cardName(live.title)));
    expect(screen.getAllByRole('button', cardName(live.title))[0].props.accessibilityState).toMatchObject({ expanded: true });
  });

  it('never opens a non-web URL from project data', async () => {
    const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
    await renderApp(<ProjectCard project={{ ...live, url: 'javascript:alert(1)' }} />);
    await fireEvent.press(screen.getByRole('button', cardName(live.title)));
    expect(open).not.toHaveBeenCalled();
    open.mockRestore();
  });
});
