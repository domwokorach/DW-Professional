// Deliberately free of imports and of the `@/` alias: scripts/generate-stack-icons.mts loads this file
// directly in Node, which cannot resolve the alias.

/**
 * Official brand marks for the delivery systems and quality tools the engineering dashboard reports on. These are the
 * monochrome Iconify simple-icons marks, which draw in currentColor, so they theme with the rest of the icon
 * set and keep their contrast in both themes. Extracted offline by the generator, so nothing is fetched at
 * runtime. Used nominatively, to identify the actual services in the pipeline.
 */
export const brandIcons = {
  github: 'simple-icons:github',
  githubActions: 'simple-icons:githubactions',
  jenkins: 'simple-icons:jenkins',
  vercel: 'simple-icons:vercel',
  eslint: 'simple-icons:eslint',
  typescript: 'simple-icons:typescript',
  nodejs: 'simple-icons:nodedotjs',
  playwright: 'simple-icons:playwright',
  sonarqube: 'simple-icons:sonarqubecloud',
  lighthouse: 'simple-icons:lighthouse',
} as const;

export type BrandName = keyof typeof brandIcons;
