"use client";
import { useState, useEffect, useRef } from "react";
import { pickHanzi, makeChoices, HANZI, HanziEntry } from "./data";
import { recordCorrect, recordWrong } from "./mastery";
import InkBuddy from "./InkBuddy";
import { sfxCorrect, sfxWrong, sfxTap, sfxCelebrate } from "./sfx";
import { speak, stopSpeaking } from "./speak";
import InkSplash from "./InkSplash";
import ProgressBar from "./ProgressBar";

const ROUNDS = 8;
const TIME_LIMIT = 6000;

/** Quest 4: Speed round — hear + see emoji, tap the character fast */
export default function SpeedRound({ onComplete }: { onComplete: () => void }) {
  const [items] = useState(() => pickHanzi(ROUNDS));
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(100);
  const [feedback, setFeedback] = useState("");
  const [mood, setMood] = useState<"idle" | "happy" | "scared">("idle");
  const [showConfetti, setShowConfetti] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval>>(undefined);
  const done = idx >= items.length;

  useEffect(() => { speak("q4_start.mp3"); return () => { stopSpeaking(); clearInterval(timerRef.current); }; }, []);

  useEffect(() => {
    if (done || feedback) return;
    setTimeLeft(100);
    const start = Date.now();
    timerRef.current = setInterval(() => {
      const pct = Math.max(0, 100 - ((Date.now() - start) / TIME_LIMIT) * 100);
      setTimeLeft(pct);
      if (pct <= 0) {
        clearInterval(timerRef.current);
        setMood("scared");
        setFeedback(`⏰ 时间到！是 ${items[idx].char}`);
        setTimeout(() => { setFeedback(""); setMood("idle"); setIdx((i) => i + 1); }, 1500);
      }
    }, 50);
    return () => clearInterval(timerRef.current);
  }, [idx, done, feedback, items]);

  useEffect(() => {
    if (!done && !feedback) speak(`char_${items[idx].char}.mp3`);
  }, [idx, done, feedback, items]);

  if (done) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-6 p-8 fade-in">
        <InkSplash active />
        <InkBuddy mood="celebrate" size={120} />
        <h2 className="text-3xl font-bold">⚡ 速度大师！</h2>
        <p className="text-xl">{score}/{items.length} 正确！</p>
        <button className="btn btn-success mt-4" onClick={() => { sfxTap(); sfxCelebrate(); stopSpeaking(); onComplete(); }}>
          🏠 完成！
        </button>
      </div>
    );
  }

  const item = items[idx];
  const choices = makeChoices(item, HANZI, 4);
  const timerColor = timeLeft > 50 ? "var(--success)" : timeLeft > 25 ? "var(--warn)" : "#ef4444";

  const pick = (choice: HanziEntry) => {
    clearInterval(timerRef.current);
    if (choice.char === item.char) {
      sfxCorrect(); setMood("happy"); setShowConfetti(true);
      setScore((s) => s + 1);
      recordCorrect(item.char);
      setFeedback(`✅ ${item.emoji} ${item.char}！`);
      setTimeout(() => { setFeedback(""); setMood("idle"); setShowConfetti(false); setIdx((i) => i + 1); }, 1000);
    } else {
      sfxWrong(); setMood("scared");
      recordWrong(item.char);
      setFeedback(`是 ${item.char}！${item.emoji}`);
      setTimeout(() => { setFeedback(""); setMood("idle"); setIdx((i) => i + 1); }, 1200);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-5 p-8 fade-in">
      <InkSplash active={showConfetti} />
      <h2 className="text-3xl font-bold">⚡ 速度挑战</h2>
      <InkBuddy mood={mood} size={80} />
      <ProgressBar value={idx + 1} total={items.length} />

      <div className="w-full max-w-xs">
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${timeLeft}%`, background: timerColor, transition: "width 0.05s linear" }} />
        </div>
      </div>

      <div className="text-5xl my-2">{item.emoji}</div>
      <div className="text-sm opacity-50">{item.meaning}</div>

      <button className="btn text-lg" style={{ background: "rgba(255,255,255,0.1)" }}
        onClick={() => speak(`char_${item.char}.mp3`)}>
        🔊 再听一次
      </button>

      <div className="text-lg min-h-[2em] font-semibold text-center">{feedback}</div>

      {!feedback && (
        <div className="grid grid-cols-2 gap-3 fade-in">
          {choices.map((c) => (
            <button key={c.char} className="btn text-5xl hanzi-display"
              style={{ background: "var(--card)", minWidth: 100, minHeight: 80 }}
              onClick={() => { sfxTap(); pick(c); }}>
              {c.char}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
