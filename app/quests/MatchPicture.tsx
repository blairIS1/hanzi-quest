"use client";
import { useState, useEffect } from "react";
import { pickHanzi, makeChoices, HANZI, HanziEntry, TrainingData } from "./data";
import { recordCorrect, recordWrong } from "./mastery";
import InkBuddy from "./InkBuddy";
import { sfxCorrect, sfxWrong, sfxTap } from "./sfx";
import { speak, stopSpeaking } from "./speak";
import Confetti from "./Confetti";
import ProgressBar from "./ProgressBar";

const ROUNDS = 8;

/** Quest 1: See the hanzi → pick the matching picture + meaning */
export default function MatchPicture({ onComplete }: { onComplete: (data: TrainingData) => void }) {
  const [items] = useState(() => pickHanzi(ROUNDS));
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [mood, setMood] = useState<"idle" | "happy" | "scared">("idle");
  const [showConfetti, setShowConfetti] = useState(false);
  const [training, setTraining] = useState<TrainingData>({});
  const done = idx >= items.length;

  useEffect(() => { speak("q1_start.mp3"); return () => stopSpeaking(); }, []);

  // Speak the character when it appears
  useEffect(() => {
    if (!done && !feedback) speak(`char_${items[idx].char}.mp3`);
  }, [idx, done, feedback, items]);

  if (done) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-6 p-8 fade-in">
        <Confetti active />
        <InkBuddy mood="celebrate" size={120} />
        <h2 className="text-3xl font-bold">🎉 太棒了！</h2>
        <button className="btn btn-success mt-4" onClick={() => { sfxTap(); stopSpeaking(); onComplete(training); }}>
          Next Quest →
        </button>
      </div>
    );
  }

  const item = items[idx];
  const choices = makeChoices(item, HANZI, 4);

  const pick = (choice: HanziEntry) => {
    if (choice.char === item.char) {
      sfxCorrect(); setMood("happy"); setShowConfetti(true);
      setTraining((t) => ({ ...t, [item.char]: (t[item.char] || 0) + 1 }));
      recordCorrect(item.char);
      setFeedback(`✅ ${item.char} = ${item.emoji} ${item.meaning} (${item.pinyin})`);
      speak("correct.mp3").then(() => {
        setFeedback(""); setMood("idle"); setShowConfetti(false);
        setIdx((i) => i + 1);
      });
    } else {
      sfxWrong(); setMood("scared");
      recordWrong(item.char);
      setFeedback(`再试一次！ ${item.char} = ${item.emoji} ${item.meaning}`);
      speak("wrong.mp3").then(() => { setFeedback(""); setMood("idle"); });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-5 p-8 fade-in">
      <Confetti active={showConfetti} />
      <h2 className="text-3xl font-bold">🖼️ 看字认图</h2>
      <InkBuddy mood={mood} size={80} />
      <p className="opacity-70 text-center">Look at the character, tap the picture!</p>
      <ProgressBar value={idx + 1} total={items.length} />

      <div className="text-8xl font-bold my-2" style={{ color: "var(--accent)" }}>{item.char}</div>

      <button className="btn text-lg" style={{ background: "rgba(255,255,255,0.1)" }}
        onClick={() => speak(`char_${item.char}.mp3`)}>
        🔊 听一听
      </button>

      <div className="text-lg min-h-[2em] font-semibold text-center">{feedback}</div>

      {!feedback && (
        <div className="grid grid-cols-2 gap-3 fade-in">
          {choices.map((c) => (
            <button key={c.char} className="btn text-2xl flex flex-col items-center gap-1"
              style={{ background: "var(--card)", minWidth: 100, minHeight: 80, padding: "0.8rem" }}
              onClick={() => { sfxTap(); pick(c); }}>
              <span className="text-3xl">{c.emoji}</span>
              <span className="text-sm opacity-70">{c.meaning}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
