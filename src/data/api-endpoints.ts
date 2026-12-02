import type { ApiEndpoint } from '@/lib/engineering/types';

/** Static registry of all Route Handler endpoints discovered from src/app/api/. */
export const API_ENDPOINTS: ApiEndpoint[] = [
  // Health
  { path: '/api/health', methods: ['GET'], category: 'health', description: 'Application health check', auth: 'none', public: true },

  // Engineering
  { path: '/api/engineering/status', methods: ['GET'], category: 'engineering', description: 'Live engineering status: GitHub Actions, Jenkins, Vercel', auth: 'rate-limited', public: true },

  // GitHub
  { path: '/api/github/contributions', methods: ['GET'], category: 'github', description: 'GitHub contribution calendar via GraphQL', auth: 'none', public: true },

  // Auth
  { path: '/api/auth/linkedin/start', methods: ['GET'], category: 'auth', description: 'Start LinkedIn OAuth flow', auth: 'none', public: true },
  { path: '/api/auth/linkedin/callback', methods: ['GET'], category: 'auth', description: 'LinkedIn OAuth callback handler', auth: 'none', public: true },
  { path: '/api/auth/linkedin/me', methods: ['GET'], category: 'auth', description: 'Get authenticated LinkedIn user', auth: 'session', public: false },
  { path: '/api/auth/linkedin/disconnect', methods: ['POST'], category: 'auth', description: 'Disconnect LinkedIn account', auth: 'session', public: false },

  // Companies
  { path: '/api/companies/search', methods: ['GET'], category: 'companies', description: 'Search company database', auth: 'rate-limited', public: true },
  { path: '/api/companies/verify', methods: ['POST'], category: 'companies', description: 'Verify company registration data', auth: 'rate-limited', public: true },

  // Comments
  { path: '/api/comments', methods: ['GET', 'POST'], category: 'comments', description: 'List approved comments or submit a new one', auth: 'rate-limited', public: true },
  { path: '/api/comments/[id]/avatar', methods: ['GET'], category: 'comments', description: 'Serve comment author avatar', auth: 'none', public: true },
  { path: '/api/comments/avatar-upload', methods: ['POST'], category: 'comments', description: 'Upload comment avatar to object storage', auth: 'rate-limited', public: true },

  // Contact
  { path: '/api/contact', methods: ['POST'], category: 'contact', description: 'Submit contact enquiry via email', auth: 'rate-limited', public: true },

  // Portfolio access
  { path: '/api/portfolio-access', methods: ['POST'], category: 'portfolio-access', description: 'Request gated portfolio access', auth: 'rate-limited', public: true },
  { path: '/api/portfolio-access/site-preview', methods: ['GET'], category: 'portfolio-access', description: 'Generate site preview screenshot', auth: 'none', public: true },

  // Resume
  { path: '/api/resume/request', methods: ['POST'], category: 'resume', description: 'Request résumé access link by email', auth: 'rate-limited', public: true },
  { path: '/api/resume/verify', methods: ['GET'], category: 'resume', description: 'Verify résumé one-time token', auth: 'token', public: true },
  { path: '/api/resume/view', methods: ['GET'], category: 'resume', description: 'View résumé document (token-gated)', auth: 'token', public: false },
  { path: '/api/resume/cv', methods: ['GET'], category: 'resume', description: 'Download CV file (token-gated)', auth: 'token', public: false },
  { path: '/api/resume/download', methods: ['GET'], category: 'resume', description: 'Download résumé PDF (token-gated)', auth: 'token', public: false },
  { path: '/api/resume/resend', methods: ['POST'], category: 'resume', description: 'Resend résumé access email', auth: 'rate-limited', public: true },

  // Upload
  { path: '/api/upload', methods: ['POST'], category: 'upload', description: 'Upload file to object storage', auth: 'session', public: false },

  // CSP
  { path: '/api/csp-report', methods: ['POST'], category: 'csp', description: 'Receive Content-Security-Policy violation reports', auth: 'none', public: true },

  // Admin
  { path: '/api/admin/login', methods: ['POST'], category: 'admin', description: 'Admin session creation', auth: 'none', public: false },
  { path: '/api/admin/logout', methods: ['POST'], category: 'admin', description: 'Admin session termination', auth: 'session', public: false },
  { path: '/api/admin/comments', methods: ['GET'], category: 'admin', description: 'Admin: list all comments', auth: 'session', public: false },
  { path: '/api/admin/comments/[id]', methods: ['GET', 'DELETE'], category: 'admin', description: 'Admin: get or delete a comment', auth: 'session', public: false },
  { path: '/api/admin/comments/[id]/approve', methods: ['POST'], category: 'admin', description: 'Admin: approve comment for display', auth: 'session', public: false },
  { path: '/api/admin/comments/[id]/reject', methods: ['POST'], category: 'admin', description: 'Admin: reject comment', auth: 'session', public: false },
  { path: '/api/admin/comments/[id]/verify', methods: ['POST'], category: 'admin', description: 'Admin: mark comment author as verified', auth: 'session', public: false },
  { path: '/api/admin/comments/[id]/unverify', methods: ['POST'], category: 'admin', description: 'Admin: remove comment author verification', auth: 'session', public: false },
  { path: '/api/admin/comments/[id]/italic', methods: ['POST'], category: 'admin', description: 'Admin: format comment as italic', auth: 'session', public: false },
  { path: '/api/admin/comments/[id]/unitalic', methods: ['POST'], category: 'admin', description: 'Admin: remove italic formatting', auth: 'session', public: false },
  { path: '/api/admin/portfolio-access/[id]', methods: ['GET', 'PATCH', 'DELETE'], category: 'admin', description: 'Admin: manage portfolio access request', auth: 'session', public: false },
  { path: '/api/admin/portfolio-access/files/[fileId]', methods: ['GET', 'DELETE'], category: 'admin', description: 'Admin: manage portfolio access file', auth: 'session', public: false },
  { path: '/api/admin/resume/[id]', methods: ['GET', 'DELETE'], category: 'admin', description: 'Admin: manage résumé request', auth: 'session', public: false },
];

export const ENDPOINT_CATEGORIES: { key: string; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'health', label: 'Health' },
  { key: 'engineering', label: 'Engineering' },
  { key: 'github', label: 'GitHub' },
  { key: 'auth', label: 'Auth' },
  { key: 'companies', label: 'Companies' },
  { key: 'comments', label: 'Comments' },
  { key: 'contact', label: 'Contact' },
  { key: 'resume', label: 'Résumé' },
  { key: 'portfolio-access', label: 'Portfolio' },
  { key: 'upload', label: 'Upload' },
  { key: 'csp', label: 'CSP' },
  { key: 'admin', label: 'Admin' },
];
