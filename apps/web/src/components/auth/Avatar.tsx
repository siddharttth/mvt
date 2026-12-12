"use client";
import { useId } from "react";

// Illustrated portraits, drawn inline so the face can move: eyes blink, the head sways a little,
// eyebrows lift and the smile widens when you answer, and the mouth moves while they "speak".
// To use photos or AI-made images instead, return an <img> here (the face animations then become CSS-only nods).

type Props = { name: string; size: number; reacting?: boolean };

export default function Avatar({ name, size, reacting = false }: Props) {
  const uid = useId().replace(/:/g, "");
  const male = name.toLowerCase() === "siddharth";
  const cls = `av ${reacting ? "av-react" : ""}`;
  const skin = male ? "#d09566" : "#d9a077";
  const neck = male ? "#b97a52" : "#c68d68";

  return (
    <svg viewBox="0 0 200 200" width={size} height={size} role="img" aria-label={`Illustrated portrait of ${name}`} className={cls}>
      <defs>
        <clipPath id={`c${uid}`}><circle cx="100" cy="100" r="100" /></clipPath>
        <linearGradient id={`g${uid}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e6eec9" /><stop offset="1" stopColor={male ? "#bfdcd6" : "#cfe2dc"} /></linearGradient>
      </defs>
      <g clipPath={`url(#c${uid})`}>
        <rect width="200" height="200" fill={`url(#g${uid})`} />

        {/* long hair behind (Asmi) */}
        {!male && <path d="M56 92 C50 40 86 34 100 34 C116 34 150 40 144 92 C146 128 154 152 148 176 L52 176 C46 152 54 128 56 92 Z" fill="#1a1514" />}

        {/* scrubs */}
        <path d="M18 205 C18 160 62 146 100 146 C138 146 182 160 182 205 Z" fill="#35858E" />
        <path d={male ? "M80 148 L100 178 L120 148 Z" : "M80 148 L100 176 L120 148 Z"} fill={neck} />
        <path d={male ? "M76 147 L100 182 L124 147" : "M76 147 L100 181 L124 147"} fill="none" stroke="#2c6f77" strokeWidth="3" strokeLinejoin="round" />
        {!male && <>
          <path d="M56 100 C52 130 54 150 50 172 C60 176 70 170 72 150 C70 130 66 116 66 100 Z" fill="#1a1514" />
          <path d="M144 100 C148 130 146 150 150 172 C140 176 130 170 128 150 C130 130 134 116 134 100 Z" fill="#1a1514" />
        </>}
        <path d={male ? "M86 118 L86 152 C92 160 108 160 114 152 L114 118 Z" : "M87 118 L87 152 C93 160 107 160 113 152 L113 118 Z"} fill={neck} />

        {/* the head: sways a little */}
        <g className="av-head">
          <ellipse cx="66" cy="100" rx="5.5" ry="9" fill={male ? "#c98a5f" : skin} />
          <ellipse cx="134" cy="100" rx="5.5" ry="9" fill={male ? "#c98a5f" : skin} />
          <ellipse cx="100" cy="94" rx={male ? 35 : 33} ry={male ? 41 : 39} fill={skin} />
          {male && <path d="M67 100 C68 126 82 138 100 138 C118 138 132 126 133 100 C130 114 118 120 100 120 C82 120 70 114 67 100 Z" fill="#2a211e" opacity=".42" />}
          {male
            ? <path d="M64 92 C60 52 82 40 100 40 C120 40 142 52 136 92 C132 76 122 68 100 68 C80 68 68 76 64 92 Z" fill="#1c1716" />
            : <path d="M66 88 C66 56 84 50 100 50 C118 50 134 58 134 88 C126 74 116 66 98 64 C84 66 72 74 66 88 Z" fill="#1a1514" />}

          {/* eyebrows lift when you answer */}
          <g className="av-brows" stroke={male ? "#1c1716" : "#1a1514"} strokeWidth={male ? 3.2 : 2.8} strokeLinecap="round" fill="none">
            <path d={male ? "M78 86 C83 82 90 82 94 85" : "M79 87 C84 83 90 83 94 86"} />
            <path d={male ? "M106 85 C110 82 117 82 122 86" : "M106 86 C110 83 116 83 121 87"} />
          </g>

          {/* eyes blink */}
          <g className="av-eyes">
            <ellipse cx={male ? 86 : 87} cy={male ? 96 : 97} rx="3.3" ry="4" fill="#241a16" /><ellipse cx={male ? 114 : 113} cy={male ? 96 : 97} rx="3.3" ry="4" fill="#241a16" />
            <circle cx={male ? 87.2 : 88.2} cy={male ? 94.6 : 95.6} r="1.1" fill="#fff" /><circle cx={male ? 115.2 : 114.2} cy={male ? 94.6 : 95.6} r="1.1" fill="#fff" />
          </g>

          <path d={male ? "M100 100 C97 108 96 111 100 112" : "M100 101 C97.5 108 97 110.5 100 111.5"} fill="none" stroke={male ? "#a66b46" : "#b57a56"} strokeWidth="2.3" strokeLinecap="round" />

          {/* mouth: a smile that widens, and opens while they speak */}
          <path className="av-mouth" d={male ? "M89 120 C95 126 105 126 111 120" : "M90 119 C95.5 125 104.5 125 110 119"} fill="none" stroke={male ? "#f3e6d8" : "#b5534a"} strokeWidth="3" strokeLinecap="round" />

          {!male && <>
            <circle cx="78" cy="106" r="5" fill="#e59a86" opacity=".32" /><circle cx="122" cy="106" r="5" fill="#e59a86" opacity=".32" />
            <circle cx="67" cy="102" r="2" fill="#f2d9a6" /><circle cx="133" cy="102" r="2" fill="#f2d9a6" />
          </>}
        </g>

        {/* stethoscope */}
        <path d="M78 149 C70 178 92 192 100 192 C108 192 130 178 122 149" fill="none" stroke="#dfe7ea" strokeWidth="3.6" strokeLinecap="round" />
        <circle cx="100" cy="194" r="7" fill="#e8eef0" stroke="#123458" strokeWidth="2" /><circle cx="100" cy="194" r="2.6" fill="#123458" />
      </g>
    </svg>
  );
}
