"use client";
import { useState, useEffect } from "react";
import MatchPicture from "./quests/MatchPicture";
import ListenPick from "./quests/ListenPick";
import PinyinMatch from "./quests/PinyinMatch";
import SpeedRound from "./quests/SpeedRound";
import InkBuddy from "./quests/InkBuddy";
import Confetti from "./quests/Confetti";
import SessionTimer, { useSessionTimer } from "./quests/SessionTimer";
import { sfxTap, sfxCelebrate } from "./quests/sfx";
import { speak, stopSpeaking } from "./quests/speak";
import { startMusic, stopMusic } from "./quests/music";
import { TrainingData, HANZI, LEVELS, levelProgress, isLevelUnlocked, getMaxUnlockedLevel } from "./quests/data";
import { masteryStats, loadMastery, masteryLevel } from "./quests/mastery";

const QUESTS = ["🖼️ 看字认图", "👂 听音选字", "🔤 拼音找字", "⚡ 速度挑战"];
type Phase = "start" | "menu" | "levels" | "q1" | "q2" | "q3" | "q4";

export default function Home() {
  const [phase, setPhase] = useState<Phase>("start");
  const [completed, setCompleted] = useState([false, false, false, false]);
  const [training, setTraining] = useState<TrainingData>({});
  const { expired, dismiss } = useSessionTimer();
  const [eyeBreak, setEyeBreak] = useState(false);
  const [eyeCountdown, setEyeCountdown] = useState(20);
  const [stats, setStats] = useState({ new_: 0, learning: 0, familiar: 0, mastered: 0 });
  const [currentLevel, setCurrentLevel] = useState(1);

  // Set data-level on body for CSS theming
  useEffect(() => {
    document.body.setAttribute("data-level", String(currentLevel));
  }, [currentLevel]);

  // Refresh stats whenever we return to menu
  useEffect(() => {
    if (phase === "menu" || phase === "levels") {
      const allChars = HANZI.map((h) => h.char);
      setStats(masteryStats(allChars));
      setCurrentLevel(getMaxUnlockedLevel());
    }
  }, [phase]);

  useEffect(() => {
    const t = setInterval(() => setEyeBreak(true), 10 * 60 * 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (!eyeBreak) return;
    setEyeCountdown(20);
    const t = setInterval(() => setEyeCountdown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(t);
  }, [eyeBreak]);

  const markDone = (i: number) => setCompleted((p) => { const n = [...p]; n[i] = true; return n; });
  const mergeTraining = (data: TrainingData) => {
    setTraining((prev) => {
      const m = { ...prev };
      for (const [k, v] of Object.entries(data)) m[k] = (m[k] || 0) + v;
      return m;
    });
  };

  if (expired) { stopMusic(); return <SessionTimer onDismiss={dismiss} />; }

  if (eyeBreak) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-6 p-8 fade-in" style={{ background: "var(--bg)" }}>
        <div className="text-7xl">👀</div>
        <h2 className="text-3xl font-bold text-center">休息一下眼睛！</h2>
        <p className="text-xl opacity-80 text-center max-w-md">看看远处 — 窗外、房间对面！</p>
        {eyeCountdown > 0 ? (
          <div className="text-6xl font-bold" style={{ color: "var(--accent)" }}>{eyeCountdown}</div>
        ) : (
          <button className="btn btn-success text-xl" onClick={() => setEyeBreak(false)}>👍 好了！</button>
        )}
      </div>
    );
  }

  // ── Start screen ──
  if (phase === "start") {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-8 p-8 fade-in">
        <InkBuddy mood="idle" size={160} />
        <h1 className="text-4xl font-bold text-center">🖌️ 汉字大冒险</h1>
        <p className="text-xl text-center opacity-80 max-w-md">Hanzi Quest — Learn Chinese Characters!</p>
        <div className="rounded-xl p-5 text-center max-w-sm" style={{ background: "rgba(232,121,249,0.1)", border: "2px solid rgba(232,121,249,0.3)" }}>
          <p className="text-2xl mb-2">📏 把平板拿远一点！</p>
          <p className="text-5xl my-3">🧒📱➡️💪</p>
          <p className="text-lg opacity-70">Hold at arm&apos;s length! 👀</p>
        </div>
        <button className="btn btn-primary text-xl" onClick={() => {
          sfxTap(); startMusic("pentatonic"); speak("welcome.mp3"); setPhase("menu");
        }}>
          🎮 开始！Start!
        </button>
      </div>
    );
  }

  // ── Level select screen ──
  if (phase === "levels") {
    const data = loadMastery();
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4 p-6 fade-in">
        <h2 className="text-3xl font-bold">📊 汉字进度</h2>

        {/* Overall stats */}
        <div className="flex gap-3 text-sm">
          <span>🆕 {stats.new_}</span>
          <span>📖 {stats.learning}</span>
          <span>👍 {stats.familiar}</span>
          <span>⭐ {stats.mastered}</span>
        </div>

        {/* Level cards */}
        <div className="flex flex-col gap-3 w-full max-w-sm mt-2">
          {LEVELS.map((lv) => {
            const unlocked = isLevelUnlocked(lv.level);
            const prog = levelProgress(lv.level);
            const chars = HANZI.filter((h) => h.level === lv.level);
            return (
              <div key={lv.level} className="rounded-xl p-4" style={{
                background: "var(--card)", opacity: unlocked ? 1 : 0.4
              }}>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold">Level {lv.level}: {lv.name}</span>
                  {unlocked ? (
                    <span className="text-sm">{prog.familiar}/{prog.total}</span>
                  ) : (
                    <span className="text-sm">🔒</span>
                  )}
                </div>
                {/* Progress bar */}
                <div className="progress-track w-full">
                  <div className="progress-fill" style={{ width: `${(prog.familiar / prog.total) * 100}%` }} />
                </div>
                {/* Character grid */}
                {unlocked && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {chars.map((h) => {
                      const lvl = masteryLevel(h.char, data);
                      const colors = ["rgba(255,255,255,0.1)", "var(--warn)", "var(--accent)", "var(--success)"];
                      return (
                        <span key={h.char} className="text-lg rounded px-1"
                          style={{ background: colors[lvl] }}>
                          {h.char}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <button className="btn btn-primary mt-4" onClick={() => { sfxTap(); setPhase("menu"); }}>
          ← 返回
        </button>
      </div>
    );
  }

  // ── Menu ──
  if (phase === "menu") {
    const phases: Phase[] = ["q1", "q2", "q3", "q4"];
    const badges = ["🖼️", "👂", "🔤", "⚡"];
    const collected = completed.filter(Boolean).length;
    const totalLearned = stats.learning + stats.familiar + stats.mastered;
    const maxLevel = getMaxUnlockedLevel();

    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-5 p-8 fade-in">
        <Confetti active={completed.every(Boolean)} />
        <InkBuddy mood={completed.every(Boolean) ? "celebrate" : "idle"} size={130} />
        <h1 className="text-4xl font-bold text-center">🖌️ 汉字大冒险</h1>

        {/* Mastery summary bar */}
        <div className="flex gap-2 text-sm opacity-70">
          <span>已学 {totalLearned}/{HANZI.length} 字</span>
          <span>·</span>
          <span>Level {maxLevel}</span>
          <span>·</span>
          <span>⭐ {stats.mastered} 掌握</span>
        </div>

        <button className="btn text-sm" style={{ background: "rgba(255,255,255,0.1)" }}
          onClick={() => { sfxTap(); setPhase("levels"); }}>
          📊 查看进度
        </button>

        <div className="flex gap-3">
          {badges.map((b, i) => (
            <span key={i} className="text-3xl" style={{ opacity: completed[i] ? 1 : 0.3, filter: completed[i] ? "none" : "grayscale(1)" }}>{b}</span>
          ))}
        </div>
        <div className="text-sm opacity-60">{collected}/4 quests</div>

        <div className="flex flex-col gap-3 w-full max-w-sm">
          {QUESTS.map((name, i) => (
            <button key={i} className="btn btn-primary flex justify-between items-center text-lg"
              style={{ opacity: i === 0 || completed[i - 1] ? 1 : 0.4, minHeight: 56 }}
              disabled={i > 0 && !completed[i - 1]}
              onClick={() => { sfxTap(); stopSpeaking(); setPhase(phases[i]); }}>
              <span>{name}</span>
              {completed[i] ? <span>✅</span> : <span className="opacity-40">{badges[i]}</span>}
            </button>
          ))}
        </div>

        {completed.every(Boolean) && (
          <>
            <div className="text-xl font-bold text-center fade-in" style={{ color: "var(--success)" }}>
              🎉 全部完成！你是汉字大师！
            </div>
            <button className="btn btn-primary" onClick={() => {
              sfxTap(); setCompleted([false, false, false, false]);
            }}>🔄 再来一轮！</button>
          </>
        )}
      </div>
    );
  }

  // ── Quest phases ──
  return (
    <>
      {phase === "q1" && <MatchPicture onComplete={(d) => { mergeTraining(d); markDone(0); setPhase("q2"); }} />}
      {phase === "q2" && <ListenPick onComplete={(d) => { mergeTraining(d); markDone(1); setPhase("q3"); }} />}
      {phase === "q3" && <PinyinMatch onComplete={(d) => { mergeTraining(d); markDone(2); setPhase("q4"); }} />}
      {phase === "q4" && <SpeedRound onComplete={() => { markDone(3); sfxCelebrate(); speak("all_done.mp3"); setPhase("menu"); }} />}
    </>
  );
}
