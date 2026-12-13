import { animationTokens } from './animation-tokens';

/**
 * Runs in <head> before the first paint, so content that will slide in is never painted in place
 * first and then hidden. Only arms the hidden state (src/styles/reveal.css keys off it): the elements
 * themselves stay exactly as the server rendered them.
 *
 * Three safeguards, because arming hides content:
 *   - reduced motion never arms at all (the system setting, or the visitor's own choice in the accessibility panel);
 *   - the timeout shows everything again if the orchestrator never mounts (script error, slow
 *     hydration, JavaScript disabled after the HTML parsed);
 *   - with no JavaScript this never runs, so the page is complete as served.
 *
 * Plain ES5 on purpose: it is inlined into the HTML and must never throw.
 */
export const REVEAL_INIT_SCRIPT = `(function(){try{var h=document.documentElement;if(matchMedia('(prefers-reduced-motion: reduce)').matches||h.getAttribute('data-a11y-motion'))return;h.setAttribute('data-reveal','armed');setTimeout(function(){if(h.getAttribute('data-reveal')==='armed')h.setAttribute('data-reveal','off')},${animationTokens.failsafeMs})}catch(e){}})();`;
