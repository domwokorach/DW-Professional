// Environment guards shared by the Playwright specs. Mutating or credentialed tests only ever run against a local or
// private server; the production site gets read-only requests.
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]']);

export const isLocalUrl = (url: string | undefined): boolean => {
  if (!url) return false;
  try {
    return LOCAL_HOSTS.has(new URL(url).hostname);
  } catch {
    return false;
  }
};

/** Reason shown when a destructive spec is skipped because the target is not a local server. */
export const NOT_LOCAL = 'mutating requests only run against a local server, never a deployed site';

/** Test-admin credentials from the environment (never committed). Seed the account into a throwaway database only. */
export const adminCredentials = () => {
  const email = process.env.E2E_ADMIN_EMAIL;
  const password = process.env.E2E_ADMIN_PASSWORD;
  return email && password ? { email, password } : null;
};

export const NO_ADMIN = 'E2E_ADMIN_EMAIL / E2E_ADMIN_PASSWORD are not set (seed a test admin into the throwaway database)';

let counter = 0;
/** A documentation-range address, unique per call, so each test has its own rate-limit and throttle bucket. */
export const uniqueIp = () => `203.0.113.${(Date.now() + counter++) % 250 + 1}`;
