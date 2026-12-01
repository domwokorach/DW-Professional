import { fireEvent, screen } from '@testing-library/react-native';
import { Linking } from 'react-native';
import ProjectCard from '~/components/projects/ProjectCard';
import { projects } from '~/lib/data';
import { renderApp } from '../test-support/render';

const live = projects.find((p) => p.url)!;
const noUrl = projects.find((p) => !p.url)!;
const cardName = (title: string) => ({ name: new RegExp(title) });
const closeName = (title: string) => ({ name: `Close ${title} details` });

let open: jest.SpyInstance;
beforeEach(() => {
  open = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
});
afterEach(() => open.mockRestore());

describe('ProjectCard', () => {
  it('renders a button labelled with the title and category, collapsed by default', async () => {
    await renderApp(<ProjectCard project={live} />);
    const card = screen.getByRole('button', cardName(live.title));
    expect(card.props.accessibilityLabel).toContain(live.category);
    expect(card.props.accessibilityState).toMatchObject({ expanded: false });
    expect(screen.getByText(live.title)).toBeTruthy();
    expect(screen.queryByText('TECHNOLOGIES AND SKILLS')).toBeNull();
    expect(screen.queryByRole('button', closeName(live.title))).toBeNull();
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
    expect(screen.getByText('TECHNOLOGIES AND SKILLS')).toBeTruthy();
    expect(screen.getByRole('header', { name: live.title })).toBeTruthy();
  });

  it('closes the modal from the close button and from the backdrop', async () => {
    await renderApp(<ProjectCard project={live} />);
    const card = () => screen.getAllByRole('button', cardName(live.title))[0];

    await fireEvent.press(card());
    await fireEvent.press(screen.getByRole('button', closeName(live.title)));
    expect(card().props.accessibilityState).toMatchObject({ expanded: false });

    await fireEvent.press(card());
    await fireEvent.press(screen.getByRole('button', { name: 'Close project details' }));
    expect(card().props.accessibilityState).toMatchObject({ expanded: false });
  });

  it('opens a project without a URL with no link actions', async () => {
    await renderApp(<ProjectCard project={noUrl} />);
    await fireEvent.press(screen.getByRole('button', cardName(noUrl.title)));
    expect(screen.queryByRole('button', { name: new RegExp(`More actions for ${noUrl.title}`) })).toBeNull();
    expect(screen.queryByText('LIVE')).toBeNull();
  });

  it('opens the supplied https URL from the primary action', async () => {
    await renderApp(<ProjectCard project={live} />);
    await fireEvent.press(screen.getByRole('button', cardName(live.title)));
    await fireEvent.press(screen.getByRole('button', { name: live.linkLabel ?? 'View project' }));
    expect(open).toHaveBeenCalledTimes(1);
    expect(open).toHaveBeenCalledWith(live.url!.trim());
  });

  it.each(['javascript:alert(1)', 'data:text/html,<script>1</script>', 'file:///etc/passwd', 'intent://x#Intent;end'])('never opens the unsafe URL %s', async (url) => {
    await renderApp(<ProjectCard project={{ ...live, url }} />);
    await fireEvent.press(screen.getByRole('button', cardName(live.title)));
    const action = screen.queryByRole('button', { name: live.linkLabel ?? 'View project' });
    if (action) await fireEvent.press(action);
    expect(open).not.toHaveBeenCalled();
  });

  it('unmounts with the modal open without errors (animation lifecycle)', async () => {
    const view = await renderApp(<ProjectCard project={live} />);
    await fireEvent.press(screen.getByRole('button', cardName(live.title)));
    await expect(view.unmount()).resolves.not.toThrow();
  });
});
