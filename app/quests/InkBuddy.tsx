"use client";

type Mood = "idle" | "happy" | "thinking" | "scared" | "celebrate";

export default function InkBuddy({ mood = "idle", size = 100, talking = false }: { mood?: Mood; size?: number; talking?: boolean }) {
  const w = size;
  const h = size;
  const bodyColor = mood === "celebrate" ? "#fbbf24" : "var(--accent, #ff461f)";
  const bodyAnim = mood === "celebrate" ? "bounce 0.5s ease-in-out infinite" : mood === "happy" ? "wiggle 0.6s ease-in-out" : "none";
  const eyeR = mood === "scared" ? 5 : mood === "happy" || mood === "celebrate" ? 2 : 3.5;

  return (
    <svg width={w} height={h} viewBox="0 0 80 80" fill="none">
      <defs>
        {/* Brush texture pattern */}
        <pattern id="brushTex" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill="transparent" />
          <circle cx="1" cy="1" r="0.5" fill="rgba(0,0,0,0.08)" />
          <circle cx="3" cy="3" r="0.3" fill="rgba(255,255,255,0.06)" />
        </pattern>
        {/* Ink gradient for the tip */}
        <linearGradient id="inkTip" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#333" />
          <stop offset="100%" stopColor="#0a0a0a" />
        </linearGradient>
      </defs>
      <style>{`
        @keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
        @keyframes wiggle{0%,100%{transform:rotate(0)}25%{transform:rotate(-3deg)}75%{transform:rotate(3deg)}}
        @keyframes drip{0%{transform:translateY(0);opacity:1}100%{transform:translateY(8px);opacity:0}}
      `}</style>
      <g style={{ transformOrigin: "40px 40px", animation: bodyAnim }}>
        {/* Brush handle (bamboo-like) */}
        <rect x="30" y="4" width="20" height="12" rx="3" fill="#c4a35a" />
        <rect x="30" y="6" width="20" height="2" rx="1" fill="rgba(0,0,0,0.1)" />
        <rect x="30" y="10" width="20" height="1" rx="0.5" fill="rgba(0,0,0,0.08)" />

        {/* Metal ferrule */}
        <rect x="29" y="15" width="22" height="5" rx="2" fill="#888" />
        <rect x="29" y="16" width="22" height="1.5" fill="rgba(255,255,255,0.15)" />

        {/* Brush body */}
        <rect x="28" y="19" width="24" height="38" rx="8" fill={bodyColor} />
        <rect x="28" y="19" width="24" height="38" rx="8" fill="url(#brushTex)" />

        {/* Brush tip — ink-soaked */}
        <path d="M30 57 Q40 74 50 57" fill="url(#inkTip)" />
        {/* Ink drip */}
        <ellipse cx="40" cy="72" rx="2" ry="2.5" fill="#1a1a1a" opacity="0.7">
          <animate attributeName="cy" values="72;80" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;0" dur="2s" repeatCount="indefinite" />
        </ellipse>

        {/* Eyes */}
        <ellipse cx="35" cy="34" rx="3" ry={eyeR} fill="#0f172a">
          {mood === "idle" && <animate attributeName="ry" values={`${eyeR};1;${eyeR}`} dur="3s" repeatCount="indefinite" begin="2s" />}
        </ellipse>
        <ellipse cx="45" cy="34" rx="3" ry={eyeR} fill="#0f172a">
          {mood === "idle" && <animate attributeName="ry" values={`${eyeR};1;${eyeR}`} dur="3s" repeatCount="indefinite" begin="2s" />}
        </ellipse>
        {/* Eye shine */}
        <circle cx="36.5" cy="32.5" r="1" fill="rgba(255,255,255,0.5)" />
        <circle cx="46.5" cy="32.5" r="1" fill="rgba(255,255,255,0.5)" />

        {/* Mouth */}
        {(mood === "happy" || mood === "celebrate") && <path d="M36 43 Q40 49 44 43" stroke="#0f172a" strokeWidth="2" fill="none" />}
        {mood === "scared" && <circle cx="40" cy="44" r="3" fill="#0f172a" />}
        {mood === "idle" && <path d="M37 43 Q40 45 43 43" stroke="#0f172a" strokeWidth="1.5" fill="none" />}
        {mood === "thinking" && <path d="M37 44 L43 44" stroke="#0f172a" strokeWidth="1.5" />}

        {/* Cheek blush */}
        {(mood === "happy" || mood === "celebrate") && <>
          <circle cx="29" cy="40" r="3" fill="#f87171" opacity="0.3" />
          <circle cx="51" cy="40" r="3" fill="#f87171" opacity="0.3" />
        </>}
      </g>
      {/* Talking dots */}
      {talking && <>
        <circle cx="56" cy="32" r="2" fill={bodyColor}>
          <animate attributeName="opacity" values="0.3;1;0.3" dur="0.6s" repeatCount="indefinite" />
        </circle>
        <circle cx="62" cy="30" r="2.5" fill={bodyColor}>
          <animate attributeName="opacity" values="0.3;1;0.3" dur="0.6s" begin="0.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="68" cy="32" r="2" fill={bodyColor}>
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
