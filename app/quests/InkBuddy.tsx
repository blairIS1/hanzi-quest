"use client";

type Mood = "idle" | "happy" | "thinking" | "scared" | "celebrate";

export default function InkBuddy({ mood = "idle", size = 100, talking = false }: { mood?: Mood; size?: number; talking?: boolean }) {
  const w = size;
  const h = size;
  const bodyColor = mood === "celebrate" ? "#fbbf24" : "#e879f9";
  const bodyAnim = mood === "celebrate" ? "bounce 0.5s ease-in-out infinite" : mood === "happy" ? "wiggle 0.6s ease-in-out" : "none";
  const eyeR = mood === "scared" ? 5 : mood === "happy" || mood === "celebrate" ? 2 : 3.5;

  return (
    <svg width={w} height={h} viewBox="0 0 80 80" fill="none">
      <style>{`
        @keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
        @keyframes wiggle{0%,100%{transform:rotate(0)}25%{transform:rotate(-3deg)}75%{transform:rotate(3deg)}}
      `}</style>
      <g style={{ transformOrigin: "40px 40px", animation: bodyAnim }}>
        {/* Brush body */}
        <rect x="28" y="8" width="24" height="50" rx="8" fill={bodyColor} />
        {/* Brush tip */}
        <path d="M32 58 Q40 72 48 58" fill="#1a1a1a" />
        {/* Eyes */}
        <ellipse cx="35" cy="30" rx="3" ry={eyeR} fill="#0f172a">
          {mood === "idle" && <animate attributeName="ry" values={`${eyeR};1;${eyeR}`} dur="3s" repeatCount="indefinite" begin="2s" />}
        </ellipse>
        <ellipse cx="45" cy="30" rx="3" ry={eyeR} fill="#0f172a">
          {mood === "idle" && <animate attributeName="ry" values={`${eyeR};1;${eyeR}`} dur="3s" repeatCount="indefinite" begin="2s" />}
        </ellipse>
        {/* Mouth */}
        {(mood === "happy" || mood === "celebrate") && <path d="M36 40 Q40 46 44 40" stroke="#0f172a" strokeWidth="2" fill="none" />}
        {mood === "scared" && <circle cx="40" cy="41" r="3" fill="#0f172a" />}
        {mood === "idle" && <path d="M37 40 Q40 42 43 40" stroke="#0f172a" strokeWidth="1.5" fill="none" />}
        {mood === "thinking" && <path d="M37 41 L43 41" stroke="#0f172a" strokeWidth="1.5" />}
        {/* Cheek blush */}
        {(mood === "happy" || mood === "celebrate") && <>
          <circle cx="29" cy="36" r="3" fill="#f87171" opacity="0.3" />
          <circle cx="51" cy="36" r="3" fill="#f87171" opacity="0.3" />
        </>}
      </g>
      {/* Talking dots */}
      {talking && <>
        <circle cx="56" cy="28" r="2" fill={bodyColor}>
          <animate attributeName="opacity" values="0.3;1;0.3" dur="0.6s" repeatCount="indefinite" />
        </circle>
        <circle cx="62" cy="26" r="2.5" fill={bodyColor}>
          <animate attributeName="opacity" values="0.3;1;0.3" dur="0.6s" begin="0.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="68" cy="28" r="2" fill={bodyColor}>
          <animate attributeName="opacity" values="0.3;1;0.3" dur="0.6s" begin="0.4s" repeatCount="indefinite" />
        </circle>
      </>}
      {mood === "celebrate" && <>
        <text x="5" y="12" fontSize="10">✨</text>
        <text x="65" y="10" fontSize="10">✨</text>
      </>}
    </svg>
  );
}
