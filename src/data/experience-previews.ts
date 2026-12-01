/**
 * Illustrative preview content for the experience timeline. Platform-neutral (no DOM, React or React Native) so the
 * website, Expo web and native builds share one script. Everything here is SIMULATED: synthetic names, no employer
 * systems, no real people and no compliance claims.
 */

import { education } from './experience';

export type PreviewKind = 'pipeline' | 'design-system' | 'terminal' | 'graph' | 'wordpress' | 'learning' | 'education';

/** Key into `previewForRole` for a role: its organisation, else its employer group, else empty. */
export const roleKey = (role: { organisation?: string; title: string }, employer?: string) => `${role.organisation ?? employer ?? ''}|${role.title}`;

/** Which preview belongs to which approved role, keyed by `${organisation or employer}|${title}`. */
export const previewForRole: Record<string, PreviewKind> = {
  'Sky|Software Engineer (Placement)': 'pipeline',
  'Lloyds Banking Group|Frontend Developer': 'design-system',
  'Lloyds Banking Group|Software Engineer': 'terminal',
  'Lloyds Banking Group|Web Developer, Innovation, Architecture and Strategy': 'graph',
  'Lion Web Vision|Web Development Training (Volunteer)': 'wordpress',
  '|Professional Development': 'learning',
};

export const previewMeta: Record<PreviewKind, { title: string; disclaimer: string }> = {
  pipeline: { title: 'Python, AWS and CI/CD workflow', disclaimer: 'Illustrative engineering workflow, not a representation of Sky’s internal infrastructure.' },
  'design-system': { title: 'Accessible design system', disclaimer: 'Illustrative miniature design system. Contrast ratios shown are computed live from the sample tokens; no compliance claim is made.' },
  terminal: { title: 'Engineering terminal', disclaimer: 'Simulated output only. No commands are executed when you interact with this preview.' },
  graph: { title: 'Innovation, graph database and AI search', disclaimer: 'Synthetic data only. No real people, organisational structures or banking systems are shown.' },
  wordpress: { title: 'WordPress website development', disclaimer: 'Fictional school website for illustration, not the original historical site.' },
  education: { title: 'Qualification progression', disclaimer: 'Illustrative graphic built from the qualifications and grades listed above. The certificate artwork is generic and is not a copy of any awarded certificate.' },
  learning: { title: 'Developer workspace: what the courses covered', disclaimer: 'Illustrative demonstration of topics studied. Sample code and output only: the test results shown are not real runs, and nothing here verifies a course or certificate.' },
};

/* ---------- Terminal ---------- */

export type TerminalLine =
  | { kind: 'cmd'; text: string }
  | { kind: 'out'; text: string; tone?: 'ok' | 'warn' | 'info' }
  | { kind: 'progress'; text: string };

export const terminalScript: TerminalLine[] = [
  { kind: 'cmd', text: 'git checkout -b feature/ui-components' },
  { kind: 'out', text: 'Switched to a new branch', tone: 'info' },
  { kind: 'cmd', text: 'npm install' },
  { kind: 'progress', text: 'Installing' },
  { kind: 'out', text: 'Dependencies installed', tone: 'ok' },
  { kind: 'cmd', text: 'npm run lint' },
  { kind: 'out', text: '2 style warnings auto-fixed', tone: 'warn' },
  { kind: 'out', text: 'Lint checks passed', tone: 'ok' },
  { kind: 'cmd', text: 'npm run test' },
  { kind: 'out', text: 'Unit tests passed', tone: 'ok' },
  { kind: 'cmd', text: 'npm run build' },
  { kind: 'progress', text: 'Building' },
  { kind: 'out', text: 'Production build completed', tone: 'ok' },
  { kind: 'cmd', text: 'git push origin feature/ui-components' },
  { kind: 'out', text: 'Changes pushed successfully', tone: 'ok' },
  { kind: 'out', text: '[Jenkins] Pipeline triggered', tone: 'info' },
  { kind: 'out', text: '[Jenkins] Build completed', tone: 'info' },
  { kind: 'out', text: '[Jenkins] Tests passed', tone: 'ok' },
  { kind: 'out', text: '[Jenkins] Release validation completed', tone: 'ok' },
  { kind: 'out', text: '✓ Workflow completed successfully', tone: 'ok' },
];

/** Ticks (one per `TERMINAL_TICK_MS`) each line takes to appear; commands type one character per tick. */
export const TERMINAL_TICK_MS = 35;
const lineTicks = (line: TerminalLine) => (line.kind === 'cmd' ? line.text.length + 8 : line.kind === 'progress' ? 24 : 6);

/** Cumulative start tick of each line, plus the total. */
export const terminalTimeline = (() => {
  const starts: number[] = [];
  let at = 0;
  for (const line of terminalScript) { starts.push(at); at += lineTicks(line); }
  return { starts, total: at };
})();

/** The terminal's visible state at `tick`: how much of each line is shown, and the progress percentage of the active bar. */
export interface TerminalFrameLine { line: TerminalLine; text: string; typing: boolean; percent: number }

export function terminalFrame(tick: number): TerminalFrameLine[] {
  return terminalScript.flatMap((line, i): TerminalFrameLine[] => {
    const local = tick - terminalTimeline.starts[i];
    if (local < 0) return [];
    if (line.kind === 'cmd') return [{ line, text: line.text.slice(0, Math.min(local, line.text.length)), typing: local < line.text.length + 1, percent: 100 }];
    if (line.kind === 'progress') return [{ line, text: line.text, typing: false, percent: Math.min(100, Math.round((local / 22) * 100)) }];
    return [{ line, text: line.text, typing: false, percent: 100 }];
  });
}

/* ---------- Pipeline ---------- */

export const pipelineStages = [
  { id: 'python', label: 'Python app', detail: 'Develop service code' },
  { id: 'git', label: 'Git', detail: 'Commit and push' },
  { id: 'ci', label: 'CI/CD', detail: 'Pipeline triggered' },
  { id: 'tests', label: 'Tests', detail: 'Automated test suite' },
  { id: 'docker', label: 'Docker build', detail: 'Container image' },
  { id: 'registry', label: 'Registry', detail: 'Push image' },
  { id: 'k8s', label: 'Kubernetes', detail: 'Orchestrate pods' },
  { id: 'aws', label: 'AWS', detail: 'Cloud deployment' },
  { id: 'health', label: 'Health check', detail: 'Verify rollout' },
] as const;

export const PIPELINE_TICK_MS = 100;
export const PIPELINE_STAGE_TICKS = 14;
export const pipelineCode = [
  'from fastapi import FastAPI',
  '',
  'app = FastAPI()',
  '',
  '@app.get("/health")',
  'def health() -> dict:',
  '    return {"status": "ok"}',
];

/* ---------- Graph, automation and search (synthetic) ---------- */

export type GraphKind = 'department' | 'team' | 'person' | 'hr' | 'manager' | 'resource';
export interface GraphNode { id: string; label: string; kind: GraphKind; x: number; y: number }

export const graphNodes: GraphNode[] = [
  { id: 'eng', label: 'Engineering', kind: 'department', x: 200, y: 40 },
  { id: 'hr', label: 'People Team', kind: 'department', x: 60, y: 150 },
  { id: 'ops', label: 'Operations', kind: 'department', x: 340, y: 150 },
  { id: 'fe', label: 'Frontend Team', kind: 'team', x: 130, y: 95 },
  { id: 'be', label: 'Platform Team', kind: 'team', x: 270, y: 95 },
  { id: 'mgr', label: 'Line Manager A', kind: 'manager', x: 200, y: 120 },
  { id: 'emp1', label: 'Employee 1', kind: 'person', x: 120, y: 200 },
  { id: 'emp2', label: 'Employee 2', kind: 'person', x: 200, y: 215 },
  { id: 'hrc', label: 'HR Contact', kind: 'hr', x: 50, y: 215 },
  { id: 'kb', label: 'Knowledge Base', kind: 'resource', x: 300, y: 215 },
];

export const graphEdges: [string, string][] = [
  ['eng', 'fe'], ['eng', 'be'], ['eng', 'mgr'], ['fe', 'emp1'], ['fe', 'mgr'], ['be', 'emp2'], ['be', 'mgr'],
  ['hr', 'hrc'], ['hr', 'eng'], ['hr', 'ops'], ['ops', 'kb'], ['emp1', 'kb'], ['emp2', 'kb'], ['emp1', 'hrc'],
];

export const searchQueries: { query: string; hits: string[]; results: string[] }[] = [
  { query: 'Find the frontend engineering team', hits: ['fe', 'eng'], results: ['Frontend Team — Engineering', 'Employee 1 — Frontend Team'] },
  { query: 'Locate my line manager', hits: ['mgr', 'emp1'], results: ['Line Manager A — Engineering', 'Reports: Employee 1, Employee 2'] },
  { query: 'Find HR contacts', hits: ['hrc', 'hr'], results: ['HR Contact — People Team', 'People Team knowledge pages'] },
  { query: 'Explore related departments', hits: ['eng', 'hr', 'ops'], results: ['Engineering ↔ People Team', 'People Team ↔ Operations'] },
];

export const automationSteps = ['Manual process', 'Python automation', 'Data processing', 'Structured results'] as const;

/* ---------- WordPress ---------- */

export const wordpressSteps = ['Empty layout', 'Header and navigation', 'Hero image', 'Content sections', 'CSS styling', 'Responsive layout', 'Completed preview'] as const;
export const wordpressDefaults = { heading: 'Sunrise Primary School', accent: '#C6A667', serif: true };

/* ---------- Learning workspace (frontend, API, database, testing) ---------- */

export type LearningId = 'frontend' | 'api' | 'database' | 'testing';
export interface LearningScene {
  id: LearningId;
  label: string;
  source: { file: string; lines: string[] };
  /** Lines shown in the result pane once the source has been typed. */
  result: { title: string; lines: string[] };
  command: string;
  output: { text: string; tone: 'ok' | 'info' }[];
}

export const learningScenes: LearningScene[] = [
  {
    id: 'frontend', label: 'Frontend', command: 'npm run dev',
    source: { file: 'CourseCard.tsx', lines: ['export function CourseCard({ title }) {', '  return (', '    <article className="card">', '      <h2>{title}</h2>', '      <button>Resume</button>', '    </article>', '  );', '}'] },
    result: { title: 'Responsive interface', lines: ['Course dashboard', 'Sample course', 'Resume'] },
    output: [{ text: 'Ready on localhost:3000', tone: 'info' }, { text: 'Compiled successfully', tone: 'ok' }],
  },
  {
    id: 'api', label: 'API', command: 'curl localhost:3000/api/courses',
    source: { file: 'app/api/courses/route.ts', lines: ['export async function GET() {', '  const courses = await getCourses();', '  return Response.json(courses);', '}'] },
    result: { title: 'GET /api/courses', lines: ['200 OK', '{', '  "title": "Sample course",', '  "lessons": 12', '}'] },
    output: [{ text: 'HTTP/1.1 200 OK', tone: 'ok' }, { text: 'content-type: application/json', tone: 'info' }],
  },
  {
    id: 'database', label: 'Database', command: 'psql -f lessons-per-course.sql',
    source: { file: 'lessons-per-course.sql', lines: ['SELECT c.title, COUNT(l.id) AS lessons', 'FROM courses c', 'JOIN lessons l ON l.course_id = c.id', 'GROUP BY c.title;'] },
    result: { title: 'Query result', lines: ['title | lessons', 'Sample course | 12', 'Another course | 8'] },
    output: [{ text: 'SELECT 2', tone: 'ok' }],
  },
  {
    id: 'testing', label: 'Testing', command: 'npm test',
    source: { file: 'courses.test.ts', lines: ['test("renders the course card", () => {', '  render(<CourseCard title="Sample" />);', '  expect(screen.getByRole("button")).toBeVisible();', '});'] },
    result: { title: 'Sample test run', lines: ['renders the course card', 'GET /api/courses returns 200', 'joins lessons to courses', 'rejects invalid input'] },
    output: [{ text: 'Tests: 4 passed, 4 total (sample)', tone: 'ok' }],
  },
];

export const LEARNING_SCENE_TICKS = 40;
export const LEARNING_TICK_MS = 100;
export const learningTotal = learningScenes.length * LEARNING_SCENE_TICKS + 4;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/** First `fraction` of the characters of `lines`, line breaks preserved (later lines are empty until reached). */
export function typedLines(lines: string[], fraction: number): string[] {
  let left = Math.round(lines.join('').length * clamp01(fraction));
  return lines.map((line) => { const shown = line.slice(0, left); left = Math.max(0, left - line.length); return shown; });
}

/** Progress of each phase of one scene at `local` ticks into it: source typing, result reveal, and terminal command. */
export function learningPhases(local: number) {
  const S = LEARNING_SCENE_TICKS;
  return { source: clamp01(local / (S * 0.4)), result: clamp01((local - S * 0.4) / (S * 0.25)), command: clamp01(local / (S * 0.2)), output: clamp01((local - S * 0.65) / (S * 0.15)) };
}

/** Current scene index at `tick`; scenes before it are complete, scenes after it are empty. */
export const learningSceneAt = (tick: number) => Math.min(learningScenes.length - 1, Math.floor(tick / LEARNING_SCENE_TICKS));

/* ---------- Education progression ---------- */

export interface QualificationStage { id: string; title: string; code: string; grade: string; institution: string; years: string; step: number }

/** Progression order, earliest first. The approved record gives one 2005–2009 span and no per-qualification dates, so this is the owner's stated order. */
const progressionOrder = ['GNVQ', 'BTEC First Diploma', 'BTEC National Diploma'];
const gradeWords: Record<string, string> = { M: 'Merit', P: 'Pass' };

/** Qualification titles and grades are parsed from the education record (`Title (MMP)`), never retyped, so they cannot drift from it. */
export const educationStages: QualificationStage[] = (() => {
  const entry = education[0];
  return progressionOrder.flatMap((title, step): QualificationStage[] => {
    const match = entry.qualifications.map((q) => /^(.+) \(([MP]+)\)$/.exec(q)).find((m) => m?.[1] === title);
    if (!match) return [];
    const code = match[2];
    return [{ id: title.toLowerCase().replace(/[^a-z]+/g, '-'), title, code, grade: [...code].map((c) => gradeWords[c]).join(', '), institution: entry.institution, years: `${entry.start.label}–${entry.end.label}`, step }];
  });
})();

export const EDU_TICK_MS = 100;
export const EDU_LINE_TICKS = 18;
export const EDU_STAGE_TICKS = 10;
export const EDU_SETTLE_TICKS = 6;
export const eduTotal = EDU_LINE_TICKS + educationStages.length * EDU_STAGE_TICKS + EDU_SETTLE_TICKS;

const unit = (n: number) => Math.max(0, Math.min(1, n));

/** Everything visible at `tick`, each as 0..1: the connector line draws first, then each stage's card and then its grade badge. */
export function educationFrame(tick: number) {
  return {
    line: unit(tick / EDU_LINE_TICKS),
    stages: educationStages.map((_, i) => {
      const start = EDU_LINE_TICKS + i * EDU_STAGE_TICKS;
      return { card: unit((tick - start) / 6), badge: unit((tick - start - 4) / 6) };
    }),
  };
}
