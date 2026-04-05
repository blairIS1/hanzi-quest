"use client";

import { loadMastery, isDue, masteryLevel, MasteryData } from "./mastery";

export type TrainingData = Record<string, number>;

export type HanziEntry = {
  char: string;
  pinyin: string;
  meaning: string;
  emoji: string;
  level: number; // 1-5
};

// ~100 first-grade hanzi in 5 levels of ~20 each (easiest → hardest)
export const HANZI: HanziEntry[] = [
  // ── Level 1: Numbers, body, basic (20) ──
  { char: "一", pinyin: "yī", meaning: "one", emoji: "1️⃣", level: 1 },
  { char: "二", pinyin: "èr", meaning: "two", emoji: "2️⃣", level: 1 },
  { char: "三", pinyin: "sān", meaning: "three", emoji: "3️⃣", level: 1 },
  { char: "四", pinyin: "sì", meaning: "four", emoji: "4️⃣", level: 1 },
  { char: "五", pinyin: "wǔ", meaning: "five", emoji: "5️⃣", level: 1 },
  { char: "六", pinyin: "liù", meaning: "six", emoji: "6️⃣", level: 1 },
  { char: "七", pinyin: "qī", meaning: "seven", emoji: "7️⃣", level: 1 },
  { char: "八", pinyin: "bā", meaning: "eight", emoji: "8️⃣", level: 1 },
  { char: "九", pinyin: "jiǔ", meaning: "nine", emoji: "9️⃣", level: 1 },
  { char: "十", pinyin: "shí", meaning: "ten", emoji: "🔟", level: 1 },
  { char: "人", pinyin: "rén", meaning: "person", emoji: "🧑", level: 1 },
  { char: "大", pinyin: "dà", meaning: "big", emoji: "🐘", level: 1 },
  { char: "小", pinyin: "xiǎo", meaning: "small", emoji: "🐜", level: 1 },
  { char: "口", pinyin: "kǒu", meaning: "mouth", emoji: "👄", level: 1 },
  { char: "手", pinyin: "shǒu", meaning: "hand", emoji: "✋", level: 1 },
  { char: "上", pinyin: "shàng", meaning: "up", emoji: "⬆️", level: 1 },
  { char: "下", pinyin: "xià", meaning: "down", emoji: "⬇️", level: 1 },
  { char: "日", pinyin: "rì", meaning: "sun/day", emoji: "☀️", level: 1 },
  { char: "月", pinyin: "yuè", meaning: "moon", emoji: "🌙", level: 1 },
  { char: "水", pinyin: "shuǐ", meaning: "water", emoji: "💧", level: 1 },

  // ── Level 2: Nature, directions (20) ──
  { char: "火", pinyin: "huǒ", meaning: "fire", emoji: "🔥", level: 2 },
  { char: "山", pinyin: "shān", meaning: "mountain", emoji: "⛰️", level: 2 },
  { char: "石", pinyin: "shí", meaning: "stone", emoji: "🪨", level: 2 },
  { char: "田", pinyin: "tián", meaning: "field", emoji: "🌾", level: 2 },
  { char: "土", pinyin: "tǔ", meaning: "earth", emoji: "🟤", level: 2 },
  { char: "天", pinyin: "tiān", meaning: "sky", emoji: "🌤️", level: 2 },
  { char: "云", pinyin: "yún", meaning: "cloud", emoji: "☁️", level: 2 },
  { char: "雨", pinyin: "yǔ", meaning: "rain", emoji: "🌧️", level: 2 },
  { char: "风", pinyin: "fēng", meaning: "wind", emoji: "💨", level: 2 },
  { char: "木", pinyin: "mù", meaning: "tree/wood", emoji: "🌳", level: 2 },
  { char: "目", pinyin: "mù", meaning: "eye", emoji: "👁️", level: 2 },
  { char: "耳", pinyin: "ěr", meaning: "ear", emoji: "👂", level: 2 },
  { char: "头", pinyin: "tóu", meaning: "head", emoji: "🗣️", level: 2 },
  { char: "足", pinyin: "zú", meaning: "foot", emoji: "🦶", level: 2 },
  { char: "左", pinyin: "zuǒ", meaning: "left", emoji: "⬅️", level: 2 },
  { char: "右", pinyin: "yòu", meaning: "right", emoji: "➡️", level: 2 },
  { char: "中", pinyin: "zhōng", meaning: "middle", emoji: "⏺️", level: 2 },
  { char: "里", pinyin: "lǐ", meaning: "inside", emoji: "📦", level: 2 },
  { char: "花", pinyin: "huā", meaning: "flower", emoji: "🌸", level: 2 },
  { char: "草", pinyin: "cǎo", meaning: "grass", emoji: "🌿", level: 2 },

  // ── Level 3: Animals, family (20) ──
  { char: "鸟", pinyin: "niǎo", meaning: "bird", emoji: "🐦", level: 3 },
  { char: "鱼", pinyin: "yú", meaning: "fish", emoji: "🐟", level: 3 },
  { char: "马", pinyin: "mǎ", meaning: "horse", emoji: "🐴", level: 3 },
  { char: "牛", pinyin: "niú", meaning: "cow", emoji: "🐄", level: 3 },
  { char: "羊", pinyin: "yáng", meaning: "sheep", emoji: "🐑", level: 3 },
  { char: "狗", pinyin: "gǒu", meaning: "dog", emoji: "🐕", level: 3 },
  { char: "猫", pinyin: "māo", meaning: "cat", emoji: "🐱", level: 3 },
  { char: "兔", pinyin: "tù", meaning: "rabbit", emoji: "🐰", level: 3 },
  { char: "虫", pinyin: "chóng", meaning: "insect", emoji: "🐛", level: 3 },
  { char: "竹", pinyin: "zhú", meaning: "bamboo", emoji: "🎋", level: 3 },
  { char: "爸", pinyin: "bà", meaning: "dad", emoji: "👨", level: 3 },
  { char: "妈", pinyin: "mā", meaning: "mom", emoji: "👩", level: 3 },
  { char: "子", pinyin: "zǐ", meaning: "child", emoji: "👶", level: 3 },
  { char: "女", pinyin: "nǚ", meaning: "girl", emoji: "👧", level: 3 },
  { char: "男", pinyin: "nán", meaning: "boy", emoji: "👦", level: 3 },
  { char: "友", pinyin: "yǒu", meaning: "friend", emoji: "🤝", level: 3 },
  { char: "好", pinyin: "hǎo", meaning: "good", emoji: "👍", level: 3 },
  { char: "早", pinyin: "zǎo", meaning: "early/morning", emoji: "🌅", level: 3 },
  { char: "白", pinyin: "bái", meaning: "white", emoji: "⬜", level: 3 },
  { char: "红", pinyin: "hóng", meaning: "red", emoji: "🔴", level: 3 },

  // ── Level 4: Actions (20) ──
  { char: "走", pinyin: "zǒu", meaning: "walk", emoji: "🚶", level: 4 },
  { char: "跑", pinyin: "pǎo", meaning: "run", emoji: "🏃", level: 4 },
  { char: "看", pinyin: "kàn", meaning: "look", emoji: "👀", level: 4 },
  { char: "听", pinyin: "tīng", meaning: "listen", emoji: "👂", level: 4 },
  { char: "说", pinyin: "shuō", meaning: "speak", emoji: "🗣️", level: 4 },
  { char: "吃", pinyin: "chī", meaning: "eat", emoji: "🍚", level: 4 },
  { char: "喝", pinyin: "hē", meaning: "drink", emoji: "🥤", level: 4 },
  { char: "打", pinyin: "dǎ", meaning: "hit/play", emoji: "🏓", level: 4 },
  { char: "开", pinyin: "kāi", meaning: "open", emoji: "🚪", level: 4 },
  { char: "关", pinyin: "guān", meaning: "close", emoji: "🔒", level: 4 },
  { char: "来", pinyin: "lái", meaning: "come", emoji: "🫳", level: 4 },
  { char: "去", pinyin: "qù", meaning: "go", emoji: "🚶‍♂️", level: 4 },
  { char: "坐", pinyin: "zuò", meaning: "sit", emoji: "🪑", level: 4 },
  { char: "站", pinyin: "zhàn", meaning: "stand", emoji: "🧍", level: 4 },
  { char: "读", pinyin: "dú", meaning: "read", emoji: "📖", level: 4 },
  { char: "写", pinyin: "xiě", meaning: "write", emoji: "✏️", level: 4 },
  { char: "黑", pinyin: "hēi", meaning: "black", emoji: "⬛", level: 4 },
  { char: "绿", pinyin: "lǜ", meaning: "green", emoji: "🟢", level: 4 },
  { char: "蓝", pinyin: "lán", meaning: "blue", emoji: "🔵", level: 4 },
  { char: "多", pinyin: "duō", meaning: "many", emoji: "📦", level: 4 },

  // ── Level 5: Objects, abstract (20) ──
  { char: "书", pinyin: "shū", meaning: "book", emoji: "📚", level: 5 },
  { char: "本", pinyin: "běn", meaning: "notebook", emoji: "📓", level: 5 },
  { char: "笔", pinyin: "bǐ", meaning: "pen", emoji: "🖊️", level: 5 },
  { char: "刀", pinyin: "dāo", meaning: "knife", emoji: "🔪", level: 5 },
  { char: "车", pinyin: "chē", meaning: "car", emoji: "🚗", level: 5 },
  { char: "门", pinyin: "mén", meaning: "door", emoji: "🚪", level: 5 },
  { char: "衣", pinyin: "yī", meaning: "clothes", emoji: "👕", level: 5 },
  { char: "米", pinyin: "mǐ", meaning: "rice", emoji: "🍚", level: 5 },
  { char: "果", pinyin: "guǒ", meaning: "fruit", emoji: "🍎", level: 5 },
  { char: "瓜", pinyin: "guā", meaning: "melon", emoji: "🍈", level: 5 },
  { char: "菜", pinyin: "cài", meaning: "vegetable", emoji: "🥬", level: 5 },
  { char: "少", pinyin: "shǎo", meaning: "few", emoji: "🤏", level: 5 },
  { char: "长", pinyin: "cháng", meaning: "long", emoji: "📏", level: 5 },
  { char: "高", pinyin: "gāo", meaning: "tall", emoji: "🦒", level: 5 },
  { char: "新", pinyin: "xīn", meaning: "new", emoji: "✨", level: 5 },
  { char: "老", pinyin: "lǎo", meaning: "old", emoji: "👴", level: 5 },
  { char: "回", pinyin: "huí", meaning: "return", emoji: "🔄", level: 5 },
  { char: "年", pinyin: "nián", meaning: "year", emoji: "📅", level: 5 },
  { char: "学", pinyin: "xué", meaning: "study", emoji: "📖", level: 5 },
  { char: "生", pinyin: "shēng", meaning: "life/born", emoji: "🌱", level: 5 },
  { char: "先", pinyin: "xiān", meaning: "first", emoji: "🥇", level: 5 },
  { char: "正", pinyin: "zhèng", meaning: "correct", emoji: "✅", level: 5 },
  { char: "力", pinyin: "lì", meaning: "power", emoji: "💪", level: 5 },
  { char: "心", pinyin: "xīn", meaning: "heart", emoji: "❤️", level: 5 },
  { char: "王", pinyin: "wáng", meaning: "king", emoji: "👑", level: 5 },
  { char: "金", pinyin: "jīn", meaning: "gold", emoji: "🥇", level: 5 },
];

// ── Level system ──

export const LEVELS = [
  { level: 1, name: "数字与基础", nameEn: "Numbers & Basics", unlockAt: 0 },
  { level: 2, name: "自然与方向", nameEn: "Nature & Directions", unlockAt: 12 },
  { level: 3, name: "动物与家人", nameEn: "Animals & Family", unlockAt: 12 },
  { level: 4, name: "动作", nameEn: "Actions", unlockAt: 12 },
  { level: 5, name: "物品与学校", nameEn: "Objects & School", unlockAt: 12 },
];

/** How many chars in a level are mastered (streak >= 2)? */
export function levelProgress(level: number): { total: number; familiar: number } {
  const data = loadMastery();
  const chars = HANZI.filter((h) => h.level === level);
  const familiar = chars.filter((h) => masteryLevel(h.char, data) >= 2).length;
  return { total: chars.length, familiar };
}

/** Is a level unlocked? Level 1 always. Others need 12+ familiar in previous level. */
export function isLevelUnlocked(level: number): boolean {
  if (level <= 1) return true;
  const prev = levelProgress(level - 1);
  return prev.familiar >= LEVELS[level - 1].unlockAt;
}

/** Get the highest unlocked level. */
export function getMaxUnlockedLevel(): number {
  for (let l = 5; l >= 1; l--) { if (isLevelUnlocked(l)) return l; }
  return 1;
}

/** Get hanzi available for the current unlocked levels. */
export function getUnlockedHanzi(): HanziEntry[] {
  const max = getMaxUnlockedLevel();
  return HANZI.filter((h) => h.level <= max);
}

// ── Picking with spaced repetition ──

/**
 * Pick N hanzi for a round, prioritizing:
 * 1. Due for review (spaced repetition)
 * 2. New (never seen)
 * 3. Random from unlocked pool
 */
export function pickHanzi(n: number): HanziEntry[] {
  const pool = getUnlockedHanzi();
  const data = loadMastery();

  // Split into due, new, and not-due
  const due: HanziEntry[] = [];
  const newChars: HanziEntry[] = [];
  const rest: HanziEntry[] = [];
  for (const h of pool) {
    const rec = data[h.char];
    if (!rec) newChars.push(h);
    else if (isDue(h.char, data)) due.push(h);
    else rest.push(h);
  }

  // Prioritize: due first, then new, then rest
  const shuffle = <T,>(a: T[]) => a.sort(() => Math.random() - 0.5);
  const ordered = [...shuffle(due), ...shuffle(newChars), ...shuffle(rest)];

  const seen = new Set<string>();
  const result: HanziEntry[] = [];
  for (const h of ordered) {
    if (!seen.has(h.char)) { seen.add(h.char); result.push(h); }
    if (result.length >= n) break;
  }
  return result;
}

// Generate wrong choices (always includes correct)
export function makeChoices<T>(correct: T, pool: T[], count: number): T[] {
  const others = pool.filter((x) => x !== correct).sort(() => Math.random() - 0.5).slice(0, count - 1);
  return [correct, ...others].sort(() => Math.random() - 0.5);
}
