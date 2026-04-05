"use client";

// Spaced repetition mastery system — persists in localStorage.
// Each character tracks: correct streak, last reviewed timestamp, next review due.
//
// Intervals: streak 0 → review now, 1 → 1 day, 2 → 3 days, 3 → 7 days, 4+ → 14 days (mastered)

const KEY = "hanzi-mastery";

export type MasteryRecord = {
  streak: number;       // consecutive correct answers
  lastReview: number;   // timestamp ms
  nextReview: number;   // timestamp ms — when it's due again
};

export type MasteryData = Record<string, MasteryRecord>;

const INTERVALS = [0, 1, 3, 7, 14]; // days, indexed by streak

function intervalMs(streak: number): number {
  const days = INTERVALS[Math.min(streak, INTERVALS.length - 1)];
  return days * 24 * 60 * 60 * 1000;
}

export function loadMastery(): MasteryData {
  if (typeof window === "undefined") return {};
  try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; }
}

function save(data: MasteryData) {
  if (typeof window !== "undefined") localStorage.setItem(KEY, JSON.stringify(data));
}

/** Record a correct answer — bump streak, schedule next review. */
export function recordCorrect(char: string): MasteryData {
  const data = loadMastery();
  const prev = data[char] || { streak: 0, lastReview: 0, nextReview: 0 };
  const now = Date.now();
  const streak = prev.streak + 1;
  data[char] = { streak, lastReview: now, nextReview: now + intervalMs(streak) };
  save(data);
  return data;
}

/** Record a wrong answer — reset streak to 0, due immediately. */
export function recordWrong(char: string): MasteryData {
  const data = loadMastery();
  const now = Date.now();
  data[char] = { streak: 0, lastReview: now, nextReview: now };
  save(data);
  return data;
}

/** Is this character due for review? */
export function isDue(char: string, data?: MasteryData): boolean {
  const d = data || loadMastery();
  const rec = d[char];
  if (!rec) return true; // never seen = due
  return Date.now() >= rec.nextReview;
}

/** Get mastery level: 0=new, 1=learning, 2=familiar, 3=mastered */
export function masteryLevel(char: string, data?: MasteryData): number {
  const d = data || loadMastery();
  const rec = d[char];
  if (!rec) return 0;
  if (rec.streak >= 4) return 3;
  if (rec.streak >= 2) return 2;
  if (rec.streak >= 1) return 1;
  return 0;
}

/** Count characters at each mastery level. */
export function masteryStats(chars: string[]): { new_: number; learning: number; familiar: number; mastered: number } {
  const data = loadMastery();
  let new_ = 0, learning = 0, familiar = 0, mastered = 0;
  for (const c of chars) {
    const lvl = masteryLevel(c, data);
    if (lvl === 0) new_++;
    else if (lvl === 1) learning++;
    else if (lvl === 2) familiar++;
    else mastered++;
  }
  return { new_, learning, familiar, mastered };
}

/** Get all characters that are due for review now. */
export function getDueChars(chars: string[]): string[] {
  const data = loadMastery();
  return chars.filter((c) => isDue(c, data));
}

/** Reset all mastery data. */
export function resetMastery() {
  if (typeof window !== "undefined") localStorage.removeItem(KEY);
}
