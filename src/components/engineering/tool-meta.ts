import { Accessibility, Braces, FlaskConical, Gauge, ScanSearch, ShieldCheck, Workflow, type LucideIcon } from 'lucide-react';
import type { BrandName } from '@/data/brand-icons';
import { UNIT_FRAMEWORK } from '@/lib/engineering/tools';
import type { ToolId } from '@/lib/engineering/types';

export interface ToolMeta { id: ToolId; name: string; category: string; brand?: BrandName; icon: LucideIcon; /** Metric keys shown on the card face; the rest sit in the expandable evidence. */ headline: string[] }

/** Card order, names and the metrics each card leads with. Names match the server's tool statuses; the server wins when it answers. */
export const TOOL_META: ToolMeta[] = [
  { id: 'eslint', name: 'ESLint', category: 'Static analysis', brand: 'eslint', icon: Workflow, headline: ['errors', 'warnings'] },
  { id: 'typescript', name: 'TypeScript', category: 'Type checking', brand: 'typescript', icon: Braces, headline: ['errors'] },
  { id: 'unit', name: UNIT_FRAMEWORK, category: 'Unit & integration', brand: 'nodejs', icon: FlaskConical, headline: ['total', 'passed', 'failed', 'skipped'] },
  { id: 'playwright', name: 'Playwright', category: 'Browser testing', icon: Workflow, headline: ['total', 'passed', 'failed', 'skipped'] },
  { id: 'axe', name: 'axe-core', category: 'Accessibility', icon: Accessibility, headline: ['pages', 'violations'] },
  { id: 'codeql', name: 'CodeQL', category: 'Security', brand: 'github', icon: ShieldCheck, headline: ['languages', 'open', 'critical', 'high'] },
  { id: 'sonar', name: 'SonarQube', category: 'Code quality', icon: ScanSearch, headline: [] },
  { id: 'lighthouse', name: 'Lighthouse CI', category: 'Performance', icon: Gauge, headline: ['mobile-performance', 'desktop-performance'] },
];
