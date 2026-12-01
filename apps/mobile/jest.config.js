// Native component and logic tests (jest-expo preset, React Native Testing Library). Browser/Next.js behaviour is covered
// by the repository's Node and Playwright suites. JUnit XML goes to ../../reports/junit/mobile.xml for CI.
module.exports = {
  preset: 'jest-expo',
  roots: ['<rootDir>/__tests__'],
  // The first render in a worker lazy-loads and transforms expo-image, the icon fonts and RN internals. With a cold transform
  // cache that measured 4.7-9.6 s (warm: ~1 s), over Jest's 5 s default, so the first ProjectCard test failed intermittently.
  // 15 s covers the measured cold start; the cache lives outside the workspace so `git clean -ffdx` on CI does not discard it.
  testTimeout: 15000,
  maxWorkers: 2,
  cacheDirectory: process.env.JEST_CACHE_DIR || require('path').join(require('os').homedir(), '.cache', 'jest-dw-mobile'),
  setupFiles: ['<rootDir>/jest.setup.js'],
  testMatch: ['**/*.test.ts?(x)'],
  moduleNameMapper: {
    '^~/(.*)$': '<rootDir>/$1',
    '^@/(.*)$': '<rootDir>/../../src/$1',
  },
  collectCoverageFrom: ['lib/**/*.ts', 'components/**/*.tsx', 'theme/**/*.ts', '!**/*.d.ts'],
  reporters: ['default', ['jest-junit', { outputDirectory: '../../reports/junit', outputName: 'mobile.xml', suiteName: 'mobile', classNameTemplate: '{filepath} › {classname}', titleTemplate: '{title}', ancestorSeparator: ' › ' }]],
};
