import { createElement } from 'react';
import {
  Archive, CodeXml, Database, FileJson, GitBranch, Layers, Package, PackageCheck, Send, ShieldCheck, Smartphone,
  FlaskConical, Upload, Workflow, Wrench, type LucideIcon,
} from 'lucide-react';

/** Icon per stage label from jenkins-stages.json. Unknown stages fall back to a neutral icon; nothing is hidden. */
const ICONS: Record<string, LucideIcon> = {
  'Tool installation': Wrench,
  Checkout: GitBranch,
  'Environment validation': ShieldCheck,
  'Dependency installation': Package,
  'Quality gates': Layers,
  'Web and mobile': CodeXml,
  'Data and security': ShieldCheck,
  'Web type-checking': CodeXml,
  'Next.js build': PackageCheck,
  'Mobile type-checking': Smartphone,
  'Expo web export': Upload,
  'Security audit': ShieldCheck,
  'PostgreSQL container': Database,
  'Database migrations': Database,
  'Automated tests': FlaskConical,
  Archive,
  'Release manifest': FileJson,
  'Post Actions': Send,
};

export const stageIcon = (label: string): LucideIcon => ICONS[label] ?? Workflow;

/** Static wrapper so callers never create a component during render. */
export function StageIcon({ label }: { label: string }) {
  return createElement(stageIcon(label), { size: 15, strokeWidth: 1.7, 'aria-hidden': true });
}
