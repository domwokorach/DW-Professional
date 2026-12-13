'use client';

import { useAccessibilityPreferences } from '@/hooks/use-accessibility-preferences';
import AccessibilitySettings from './accessibility-settings';
import MagnificationLens from './magnification-lens';
import ReadingGuide from './reading-guide';
import SoundGuard from './sound-guard';
import TextToSpeech from './text-to-speech';
import VirtualKeyboard from './virtual-keyboard';

/** The panel button, plus whichever optional tools the visitor has switched on. Mounted once in the root layout. */
export default function AccessibilityProvider() {
  const { preferences: p } = useAccessibilityPreferences();
  return (
    <>
      <AccessibilitySettings />
      {p.soundOff && <SoundGuard />}
      {p.readingGuide && <ReadingGuide />}
      {p.lens && <MagnificationLens />}
      {p.speech && <TextToSpeech />}
      {p.virtualKeyboard && <VirtualKeyboard />}
    </>
  );
}
