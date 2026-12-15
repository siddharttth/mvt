// Original illustrations and icons for the public pages, in the brand colours only:
// navy #123458, lime #E6EEC9, teal #35858E, sky #4E8D9C, plus light tints of them.

// One tint and one line colour everywhere, so cards and pages match. (Lime is the page itself, so never a card tint.)
export const TINT = "#d5e7e3";
export const INK = "#123458";

const bone = { fill: "#fffdf6" };
const soft = { fill: "#4e8d9c", fillOpacity: 0.45 };

const ART: Record<string, React.ReactNode> = {
  "knee-replacement": (<>
    <path {...bone} d="M62 18h28l-1 40c8 3 17 8 17 18 0 7-7 9-13 7-4 6-12 6-17 2-5 4-14 4-18-2-6 2-12-1-12-8 0-9 8-14 16-17z" />
    <path {...soft} d="M47 77c8-8 20-6 29-3 9-4 22-5 30 2 0 7-7 9-13 7-4 6-12 6-17 2-5 4-14 4-18-2-6 2-11 0-11-6z" />
    <path {...bone} d="M50 93h54c0 9-7 13-14 16l-3 33H67l-3-33c-8-3-14-7-14-16z" />
    <path d="M50 93h54" strokeWidth="7" />
  </>),
  "hip-replacement": (<>
    <path {...bone} d="M28 30c20-14 46-10 58 8 8 12 6 26-2 32l-14-6c-8 6-4 20-14 26-12 6-18-8-30-14-14-8-12-34 2-46z" />
    <circle {...soft} cx="86" cy="72" r="23" />
    <circle {...bone} cx="86" cy="72" r="14" />
    <path {...bone} d="M94 82l16 8c10 0 16 8 12 16l-10 36H94l6-34c-4-6-8-12-14-15z" />
  </>),
  "spine-surgery": (<>
    {[[66, 16], [74, 42], [76, 68], [68, 94], [60, 120]].map(([x, y], i) => (
      <g key={y}>
        <rect {...(i === 2 ? soft : bone)} x={x - 14} y={y} width="36" height="20" rx="8" />
        <path d={`M${x + 24} ${y + 10}h12`} />
      </g>
    ))}
  </>),
  "heart-bypass": (<>
    <path {...bone} d="M80 138C42 116 22 90 26 64c3-20 26-30 42-16l12 12 12-12c16-14 39-4 42 16 4 26-16 52-54 74z" />
    <path d="M70 62c2 20 14 30 12 52" strokeWidth="6" />
    <circle cx="80" cy="88" r="7" fill="currentColor" />
    <path d="M70 56c34 4 46 34 16 60" strokeDasharray="7 7" />
  </>),
  "heart-valve-replacement": (<>
    <circle {...bone} cx="80" cy="80" r="56" />
    <circle {...soft} cx="80" cy="80" r="42" />
    <path {...bone} d="M80 80 44 58c8-12 21-20 36-20s28 8 36 20z" />
    <path d="M80 80v42M80 80 44 58M80 80l36-22" />
    {[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cx={80 + 49 * Math.cos((a * Math.PI) / 180)} cy={80 + 49 * Math.sin((a * Math.PI) / 180)} r="2.5" fill="currentColor" />)}
  </>),
  "cancer-treatment": (<>
    <path {...bone} d="M80 20c-20 0-28 14-22 30l40 90 20-10-32-70c-6-14-8-20-6-24z" />
    <path {...soft} d="M80 20c20 0 28 14 22 30l-40 90-20-10 32-70c6-14 8-20 6-24z" />
  </>),
  ivf: (<>
    <circle {...soft} cx="80" cy="80" r="60" />
    <circle {...bone} cx="80" cy="80" r="46" />
    {[[68, 68], [94, 72], [72, 94], [94, 96]].map(([x, y]) => <circle key={`${x}-${y}`} {...soft} cx={x} cy={y} r="14" />)}
  </>),
  "weight-loss-surgery": (<>
    <path {...bone} d="M66 18v26c-22 8-34 30-32 54 2 26 22 40 46 38 28-2 46-22 44-52-1-18-10-30-22-30-10 0-12 10-20 8-4-2-4-8-4-18V18z" />
    <path d="M104 62c-12 22-18 46-12 70" strokeDasharray="7 7" />
    <path {...soft} d="M104 56c12 2 19 13 20 28 1 24-10 40-32 48-6-24 0-52 12-76z" />
  </>),
  "cataract-surgery": (<>
    <path {...bone} d="M14 80c18-30 42-44 66-44s48 14 66 44c-18 30-42 44-66 44S32 110 14 80z" />
    <circle {...soft} cx="80" cy="80" r="30" />
    <circle cx="80" cy="80" r="13" fill="currentColor" />
    <circle cx="86" cy="73" r="5" fill="#e6eec9" stroke="none" />
    <path d="M126 24v18M117 33h18" />
  </>),
  "organ-transplant": (<>
    <path {...bone} d="M54 44c-22 0-36 18-36 38s14 36 30 36c12 0 16-8 14-18-2-8-10-10-10-18s10-8 12-18-2-20-10-20z" />
    <path {...soft} d="M106 44c22 0 36 18 36 38s-14 36-30 36c-12 0-16-8-14-18 2-8 10-10 10-18s-10-8-12-18 2-20 10-20z" />
    <path d="M60 28c14-10 30-10 42 0M102 28l-12-1M102 28l-2-12M100 134c-14 10-30 10-42 0M58 134l12 1M58 134l2 12" />
  </>),
  "india-medical-visa": (<>
    <rect {...bone} x="38" y="20" width="84" height="120" rx="10" />
    <circle {...soft} cx="80" cy="68" r="26" />
    <path d="M54 68h52M80 42c-16 14-16 38 0 52 16-14 16-38 0-52M58 114h44M66 126h28" />
  </>),
  "is-surgery-in-india-safe": (<>
    <path {...bone} d="M80 18l52 20v36c0 34-22 56-52 68-30-12-52-34-52-68V38z" />
    <path {...soft} d="M80 34l38 15v26c0 25-16 42-38 52z" />
    <path d="M56 78l18 18 32-34" strokeWidth="8" />
  </>),
  "cost-of-treatment-in-india": (<>
    <rect {...bone} x="26" y="44" width="108" height="86" rx="14" />
    <path {...soft} d="M40 44l66-22 8 22z" />
    <rect {...soft} x="94" y="72" width="40" height="30" rx="8" />
    <circle cx="108" cy="87" r="4" fill="currentColor" />
    <path d="M44 76h30M44 94h22" />
  </>),
  brand: (<>
    <circle {...bone} cx="80" cy="80" r="50" />
    <ellipse cx="80" cy="80" rx="68" ry="26" transform="rotate(-25 80 80)" />
    <path {...soft} d="M68 54h24v14h14v24H92v14H68V92H54V68h14z" />
  </>),
};

export function Art({ slug, className = "" }: { slug: string; className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={className} style={{ color: INK }} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ART[slug] ?? ART.brand}
    </svg>
  );
}

const ICONS = {
  report: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
  chat: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
  plane: "M10.5 13.5 3 11l1-2 8 .5 5-5c1-1 3-1 3 .5s-1 2.500-2 3.500l-4 4 .5 8-2 1-2.500-7.500L7 17l.5 3-1.5 1-2-4-3-1.500 1-1.500 3 .5z",
  hospital: "M4 21V5h16v16M2 21h20M12 8v6M9 11h6M10 21v-4h4v4",
  bed: "M3 18V6M3 14h18v4M3 11h18v3M7 11V9h5v2",
  home: "M4 11l8-7 8 7M6 10v10h12V10M10 20v-6h4v6",
  wallet: "M4 7h15v13H4zM4 7l11-3v3M15 13h4",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7v5l3 3",
  shield: "M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM8.5 12l2.500 2.500 4.500-5",
  alert: "M12 4 2.500 20h19zM12 10v4M12 17h.01",
  check: "M5 12.500l4.500 4.500L19 7",
  tag: "M3 12V4h8l10 10-8 8zM7.500 8.500h.01",
  users: "M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7M2 20c0-4 3-6 7-6s7 2 7 6M16 4.500a3.500 3.500 0 0 1 0 6.500M18 14c3 .5 4 3 4 6",
  lock: "M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3",
  question: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.400-1 .900-1 1.700M12 17h.01",
  pin: "M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11M12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5",
} as const;
export type IconName = keyof typeof ICONS;

export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}
