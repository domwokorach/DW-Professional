import { screen } from '@testing-library/react-native';
import { Text, View } from 'react-native';
import * as Reanimated from 'react-native-reanimated';
import { animationTokens } from '@/lib/animation-tokens';
import { revealGeometry, visibleHeight } from '@/lib/reveal-geometry';
import ScrollReveal from '~/components/animations/ScrollReveal';
import { RevealScrollProvider } from '~/components/animations';
import { ExperienceSection } from '~/components/sections/ExperienceSection';
import { revealMotion } from '~/theme';
import { renderApp } from '../test-support/render';

const scroll = () => ({
  y: { value: 0 } as Reanimated.SharedValue<number>,
  viewport: { value: 844 } as Reanimated.SharedValue<number>,
});

describe('ScrollReveal', () => {
  it('always renders its children, inside a scrolling page and on a standalone screen', async () => {
    await renderApp(
      <RevealScrollProvider value={scroll()}>
        <ScrollReveal><Text>Inside the page</Text></ScrollReveal>
      </RevealScrollProvider>,
    );
    expect(screen.getByText('Inside the page')).toBeTruthy();

    await renderApp(<ScrollReveal><Text>Standalone screen</Text></ScrollReveal>);
    expect(screen.getByText('Standalone screen')).toBeTruthy();
  });

  it('shows the content when the position cannot be measured, rather than leaving it hidden', async () => {
    // The Reanimated test double returns null from measure(), which is the un-measurable case.
    await renderApp(
      <RevealScrollProvider value={scroll()}>
        <ScrollReveal><Text>Fail-safe</Text></ScrollReveal>
      </RevealScrollProvider>,
    );
    const style = screen.getByText('Fail-safe').parent?.props.style;
    expect(JSON.stringify(style)).toContain('"opacity":1');
  });

  it('renders a plain view with no animation when Reduce Motion is on', async () => {
    const reduced = jest.spyOn(Reanimated, 'useReducedMotion').mockReturnValue(true);
    await renderApp(
      <RevealScrollProvider value={scroll()}>
        <ScrollReveal order={3} style={{ marginTop: 12 }}><Text>Reduced</Text></ScrollReveal>
      </RevealScrollProvider>,
    );
    expect(screen.getByText('Reduced')).toBeTruthy();
    expect(JSON.stringify(screen.getByText('Reduced').parent?.props.style)).not.toContain('opacity');
    reduced.mockRestore();
  });

  it('keeps the approved employment content intact while animating it', async () => {
    await renderApp(
      <RevealScrollProvider value={scroll()}>
        <ExperienceSection />
      </RevealScrollProvider>,
    );
    expect(screen.getByText('EXPERIENCE')).toBeTruthy();
    expect(screen.getByText('EARLIER EXPERIENCE')).toBeTruthy();
    // No interactive career timeline was reintroduced.
    expect(screen.queryByText(/My professional journey/i)).toBeNull();
  });
});

describe('native motion tokens', () => {
  it('come from the shared tokens, so web and native move the same way', () => {
    expect(revealMotion.enter).toBe(animationTokens.duration.enter);
    expect(revealMotion.exit).toBe(animationTokens.duration.exit);
    expect(revealMotion.stagger).toBe(animationTokens.stagger);
    expect(revealMotion.y).toBe(animationTokens.displacement.compactY);
    expect(revealMotion.x).toBe(animationTokens.displacement.compactX);
    expect(revealMotion.exitScale).toBe(animationTokens.exitScale);
  });

  it('shares one viewport rule with the website', () => {
    const viewport = 844;
    const onScreen = { top: 600, height: 300 };
    expect(revealGeometry(onScreen, viewport, visibleHeight(onScreen, viewport)).onScreen).toBe(true);
    expect(revealGeometry(onScreen, viewport, visibleHeight(onScreen, viewport)).from).toBe('below');
    const above = { top: -280, height: 300 };
    expect(revealGeometry(above, viewport, visibleHeight(above, viewport)).from).toBe('above');
  });
});
