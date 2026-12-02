// Jest stand-in for Reanimated 4. Layout/entering animations are chainable no-ops and animated components are the plain
// React Native ones, so component behaviour (rendering, a11y, presses) is testable; animation timing is not covered here.
const React = require('react');
const { View, Text, Image, ScrollView } = require('react-native');

const builder = () => new Proxy(function () {}, { get: () => builder(), apply: () => builder() });
const value = (v) => ({ value: v });

const Animated = { View, Text, Image, ScrollView, createAnimatedComponent: (c) => c };
module.exports = {
  __esModule: true,
  default: Animated,
  ...Animated,
  FadeIn: builder(), FadeInUp: builder(), FadeInDown: builder(), FadeOut: builder(), FadeOutUp: builder(), FadeInRight: builder(), FadeOutLeft: builder(),
  ZoomIn: builder(), ZoomOut: builder(), Layout: builder(), LinearTransition: builder(),
  ReduceMotion: { System: 'system', Always: 'always', Never: 'never' },
  Easing: new Proxy({}, { get: () => (...a) => a }),
  useSharedValue: (v) => React.useRef(value(v)).current,
  useAnimatedRef: () => React.useRef(null),
  // measure() needs the native layout; under jest there is none, and ScrollReveal treats null as
  // "show the content", which is what the tests assert.
  measure: () => null,
  useAnimatedReaction: (prepare, react) => { const v = prepare(); react(v, null); },
  useDerivedValue: (fn) => value(fn()),
  useReducedMotion: () => false,
  useAnimatedStyle: (fn) => fn(),
  useAnimatedProps: (fn) => fn(),
  withSpring: (v) => v, withTiming: (v) => v, withDelay: (_d, v) => v, withRepeat: (v) => v, withSequence: (...v) => v[v.length - 1],
  interpolate: (x, input, output) => output[0] + ((x - input[0]) / (input[1] - input[0] || 1)) * (output[1] - output[0]),
  cancelAnimation: () => {},
  runOnJS: (fn) => fn,
};
