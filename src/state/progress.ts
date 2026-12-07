import { readingSections } from '../data/reading';
import { chapters } from '../data/chapters';

export interface Level {
  level: number;
  title: string;
  min: number;
}

export const LEVELS: Level[] = [
  { level: 1, title: 'Yangi o‘quvchi', min: 0 },
  { level: 2, title: 'Qiziquvchi', min: 80 },
  { level: 3, title: 'Bilimdon', min: 200 },
  { level: 4, title: 'Talaba-huquqshunos', min: 360 },
  { level: 5, title: 'Konstitutsiya bilimdoni', min: 560 },
  { level: 6, title: 'Konstitutsiya himoyachisi', min: 800 },
];

export interface Progress {
  xp: number;
  read: number[];
  tested: Record<number, { correct: number; total: number }>;
}

const KEY = 'konstitutsiya-progress-v2';

const empty: Progress = { xp: 0, read: [], tested: {} };

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...empty };
    const p = JSON.parse(raw) as Progress;
    return {
      xp: typeof p.xp === 'number' ? p.xp : 0,
      read: Array.isArray(p.read) ? p.read : [],
      tested: p.tested && typeof p.tested === 'object' ? p.tested : {},
    };
  } catch {
    return { ...empty };
  }
}

export function saveProgress(p: Progress): void {
  localStorage.setItem(KEY, JSON.stringify(p));
}

export function levelOf(xp: number): Level {
  let cur = LEVELS[0];
  for (const l of LEVELS) if (xp >= l.min) cur = l;
  return cur;
}

export function nextLevel(xp: number): Level | null {
  for (const l of LEVELS) if (xp < l.min) return l;
  return null;
}

export function levelProgressPct(xp: number): number {
  const cur = levelOf(xp);
  const next = nextLevel(xp);
  if (!next) return 100;
  const span = next.min - cur.min;
  if (span <= 0) return 100;
  return Math.min(100, Math.round(((xp - cur.min) / span) * 100));
}

export const READ_XP = 25;
export const CORRECT_XP = 10;
export const PERFECT_BONUS_XP = 30;

export function testsUnlocked(p: Progress): number[] {
  return readingSections.filter((s) => p.read.includes(s.id)).map((s) => s.id);
}

export function allTestsDone(p: Progress): boolean {
  return chapters.every((c) => p.tested[c.id] !== undefined);
}

export function totalBestCorrect(p: Progress): number {
  return Object.values(p.tested).reduce((s, t) => s + t.correct, 0);
}

export function totalQuestionsAll(): number {
  return chapters.reduce((s, c) => s + c.questions.length, 0);
}
