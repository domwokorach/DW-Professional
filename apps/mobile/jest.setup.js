// Reanimated 4 / Worklets need their native runtime, which does not exist under jest; test doubles stand in for it.
jest.mock('react-native-worklets', () => require('react-native-worklets/lib/module/mock'));
jest.mock('react-native-reanimated', () => require('./test-support/reanimated-mock'));
