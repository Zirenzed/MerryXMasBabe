import { useId } from "react";

/* All artwork is hand-built inline SVG so the story has no image files to load. */

const uid = (raw) => raw.replace(/[^a-zA-Z0-9]/g, "");

/* ───────────────────────── Puppy ───────────────────────── */

const PUPPY_TONES = {
  brown: { head: "#E2B987", ear: "#8A5530", patch: "#A8703F", muzzle: "#FBF1DE", scarf: "#8F3038", stripe: "#C6A15B" },
  cream: { head: "#F5E6CB", ear: "#C08A55", patch: "#E3BE8C", muzzle: "#FFF8EA", scarf: "#173B32", stripe: "#C6A15B" }
};

export function PuppySVG({ mood = "idle", tone = "brown", size = 120, label }) {
  const c = PUPPY_TONES[tone] || PUPPY_TONES.brown;
  const dark = "#47352E";
  const cheer = mood === "cheer";
  return (
    <svg
      viewBox="0 0 120 132"
      width={size}
      height={(size * 132) / 120}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`puppy-svg ${cheer ? "is-cheer" : ""}`}
    >
      {/* tail */}
      <path className="pup-tail" d="M90 110 Q113 100 108 80" stroke={c.ear} strokeWidth="9" strokeLinecap="round" fill="none" />
      {/* body */}
      <ellipse cx="60" cy="108" rx="29" ry="21" fill={c.head} />
      <ellipse cx="60" cy="113" rx="17" ry="14" fill={c.muzzle} />
      {/* paws */}
      <ellipse cx="46" cy="125" rx="10" ry="6" fill={c.muzzle} stroke={c.head} strokeWidth="1" />
      <ellipse cx="74" cy="125" rx="10" ry="6" fill={c.muzzle} stroke={c.head} strokeWidth="1" />
      {/* ears (behind head) */}
      <path className="pup-ear pup-ear-l" d="M31 38 Q12 46 17 74 Q22 87 35 75 Q42 60 39 42 Z" fill={c.ear} />
      <path className="pup-ear pup-ear-r" d="M89 38 Q108 46 103 74 Q98 87 85 75 Q78 60 81 42 Z" fill={c.ear} />
      {/* head */}
      <ellipse cx="60" cy="57" rx="35" ry="31" fill={c.head} />
      <ellipse cx="45" cy="52" rx="11" ry="12" fill={c.patch} opacity="0.8" />
      {/* muzzle */}
      <ellipse cx="60" cy="71" rx="16" ry="12" fill={c.muzzle} />
      {/* eyes */}
      <g className="pup-eyes">
        {cheer ? (
          <>
            <path d="M39 58 Q46 48 53 58" stroke={dark} strokeWidth="3.2" fill="none" strokeLinecap="round" />
            <path d="M67 58 Q74 48 81 58" stroke={dark} strokeWidth="3.2" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="46" cy="57" rx="5.4" ry="6.6" fill={dark} />
            <ellipse cx="74" cy="57" rx="5.4" ry="6.6" fill={dark} />
            <circle cx="44.2" cy="54.6" r="2.1" fill="#fff" />
            <circle cx="72.2" cy="54.6" r="2.1" fill="#fff" />
            <circle cx="48" cy="59.6" r="1" fill="#fff" />
            <circle cx="76" cy="59.6" r="1" fill="#fff" />
          </>
        )}
      </g>
      {/* blush */}
      <ellipse cx="34" cy="68" rx="5.5" ry="3.2" fill="#E58A8A" opacity="0.5" />
      <ellipse cx="86" cy="68" rx="5.5" ry="3.2" fill="#E58A8A" opacity="0.5" />
      {/* nose + mouth */}
      <path d="M53.5 64 Q60 60 66.5 64 Q64.5 70.5 60 71 Q55.5 70.5 53.5 64 Z" fill={dark} />
      <ellipse cx="58" cy="64.2" rx="2" ry="1" fill="#fff" opacity="0.5" />
      {cheer ? (
        <>
          <path d="M51 75 Q60 90 69 75 Z" fill="#8F3038" />
          <ellipse cx="60" cy="82" rx="4.4" ry="3" fill="#E88A94" />
        </>
      ) : (
        <path d="M60 71 L60 75 M60 75 Q55 80 50.5 76 M60 75 Q65 80 69.5 76" stroke={dark} strokeWidth="1.9" fill="none" strokeLinecap="round" />
      )}
      {/* scarf */}
      <path d="M33 86 Q60 101 87 86 L85 97 Q60 111 35 97 Z" fill={c.scarf} />
      <path d="M44 93 L45.5 102 M56 97 L56 106 M68 97 L68 106 M76 93 L74.5 102" stroke={c.stripe} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M71 98 L84 121 L73 123 L66 103 Z" fill={c.scarf} />
      <path d="M76 111 L82 110 M77.5 116 L83.5 115" stroke={c.stripe} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/* ───────────────────────── Stars & ornaments ───────────────────────── */

export function starPoints(cx, cy, outer, inner, n = 5) {
  const pts = [];
  for (let i = 0; i < n * 2; i += 1) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI / n) * i - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
}

export function StarGlyph({ size = 32, color = "#E0C17E" }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" className="star-glyph">
      <polygon points={starPoints(16, 16.5, 14, 6)} fill={color} stroke="#FFF3C9" strokeWidth="1" strokeLinejoin="round" />
    </svg>
  );
}

const luminance = (hex) => {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
};

export function OrnamentIcon({ icon, color = "#8F3038", size = 44 }) {
  const ink = luminance(color) > 0.6 ? "#8F3038" : "#F5EBD8";
  return (
    <svg viewBox="0 0 40 48" width={size} height={(size * 48) / 40} aria-hidden="true">
      <path d="M20 0 L20 8" stroke="#C6A15B" strokeWidth="1.4" />
      <rect x="16" y="7" width="8" height="5" rx="1.5" fill="#C6A15B" />
      <circle cx="20" cy="28" r="16" fill={color} />
      <ellipse cx="14" cy="21" rx="4.5" ry="3" fill="#fff" opacity="0.28" transform="rotate(-30 14 21)" />
      <circle cx="20" cy="28" r="16" fill="none" stroke="#00000022" strokeWidth="1" />
      {icon === "star" && <polygon points={starPoints(20, 28.5, 8, 3.4)} fill={ink} />}
      {icon === "heart" && (
        <path d="M20 36 C11.5 30 11.5 21 17.4 21 C19 21 20 22.2 20 23.6 C20 22.2 21 21 22.6 21 C28.5 21 28.5 30 20 36 Z" fill={ink} />
      )}
      {icon === "bell" && (
        <>
          <path d="M13.5 34 Q13.5 24 20 22 Q26.5 24 26.5 34 Z" fill={ink} />
          <circle cx="20" cy="36" r="1.8" fill={ink} />
        </>
      )}
      {icon === "snow" && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round">
          <path d="M20 20 L20 36" />
          <path d="M13 24 L27 32" />
          <path d="M13 32 L27 24" />
        </g>
      )}
      {icon === "gift" && (
        <g>
          <rect x="13.5" y="26" width="13" height="10" rx="1.5" fill={ink} />
          <path d="M20 26 L20 36 M13.5 30.5 L26.5 30.5" stroke={color} strokeWidth="1.6" />
          <path d="M20 26 Q15 21 17 24.5 M20 26 Q25 21 23 24.5" stroke={ink} strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

/* ───────────────────────── Christmas tree ───────────────────────── */

const quadPoint = (p0, p1, p2, t) => ({
  x: (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0],
  y: (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]
});

const GARLANDS = [
  { p0: [70, 98], p1: [110, 120], p2: [150, 98] },
  { p0: [50, 166], p1: [110, 192], p2: [170, 166] },
  { p0: [50, 214], p1: [110, 242], p2: [170, 214] }
];
const BULB_COLORS = ["#FFD98A", "#F5EBD8", "#FF9AA2", "#FFD98A", "#F5EBD8"];
const BAUBLES = [
  [92, 84, "#8F3038"], [128, 88, "#C6A15B"], [80, 144, "#C6A15B"], [142, 148, "#8F3038"],
  [110, 166, "#F5EBD8"], [68, 198, "#8F3038"], [152, 200, "#C6A15B"], [110, 200, "#F5EBD8"], [88, 234, "#C6A15B"], [134, 232, "#8F3038"]
];

export function TreeSVG({ decorated = true, presents = false, className = "" }) {
  const id = uid(useId());
  return (
    <svg viewBox="0 0 220 280" className={`tree-svg ${className}`} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}glow`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFD98A" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFD98A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}t1`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2F7262" />
          <stop offset="100%" stopColor="#1D5144" />
        </linearGradient>
      </defs>
      <circle cx="110" cy="140" r="130" fill={`url(#${id}glow)`} />
      <ellipse cx="110" cy="268" rx="104" ry="10" fill="#F5EBD8" opacity="0.92" />
      <rect x="100" y="238" width="20" height="30" rx="3" fill="#47352E" />
      <path d="M110 118 L192 240 Q110 256 28 240 Z" fill={`url(#${id}t1)`} />
      <path d="M110 66 L178 174 Q110 188 42 174 Z" fill={`url(#${id}t1)`} />
      <path d="M110 24 L156 106 Q110 118 64 106 Z" fill={`url(#${id}t1)`} />
      {/* snow on branches */}
      <path d="M96 40 Q110 34 124 40 L132 56 Q110 50 88 56 Z" fill="#F5EBD8" opacity="0.7" />
      <path d="M44 172 Q60 160 80 170" stroke="#F5EBD8" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6" />
      <path d="M30 238 Q50 226 74 236" stroke="#F5EBD8" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6" />
      {/* garlands + fairy bulbs */}
      {GARLANDS.map((g, gi) => (
        <g key={gi}>
          <path
            d={`M${g.p0[0]} ${g.p0[1]} Q${g.p1[0]} ${g.p1[1]} ${g.p2[0]} ${g.p2[1]}`}
            stroke="#C6A15B"
            strokeWidth="1.6"
            fill="none"
            strokeLinecap="round"
          />
          {[0.04, 0.27, 0.5, 0.73, 0.96].map((t, bi) => {
            const p = quadPoint(g.p0, g.p1, g.p2, t);
            return (
              <circle
                key={bi}
                className="twinkle"
                style={{ animationDelay: `${(gi * 5 + bi) * -0.37}s` }}
                cx={p.x}
                cy={p.y + 2.4}
                r="3.1"
                fill={BULB_COLORS[bi]}
              />
            );
          })}
        </g>
      ))}
      {decorated &&
        BAUBLES.map(([x, y, col], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="6" fill={col} />
            <circle cx={x - 2} cy={y - 2.2} r="1.8" fill="#fff" opacity="0.45" />
          </g>
        ))}
      {/* star */}
      <g className="tree-star">
        <polygon points={starPoints(110, 22, 15, 6.4)} fill="#FFD98A" stroke="#FFF3C9" strokeWidth="1.2" strokeLinejoin="round" />
        <circle cx="110" cy="22" r="22" fill="#FFD98A" opacity="0.18" />
      </g>
      {presents && (
        <g>
          <rect x="34" y="246" width="30" height="22" rx="2" fill="#8F3038" />
          <path d="M49 246 V268 M34 257 H64" stroke="#C6A15B" strokeWidth="3" />
          <rect x="156" y="250" width="26" height="18" rx="2" fill="#C6A15B" />
          <path d="M169 250 V268 M156 259 H182" stroke="#8F3038" strokeWidth="3" />
          <rect x="68" y="256" width="20" height="12" rx="2" fill="#F5EBD8" />
          <path d="M78 256 V268" stroke="#8F3038" strokeWidth="2.6" />
        </g>
      )}
    </svg>
  );
}

/* ───────────────────────── Winter village ───────────────────────── */

function House({ x, y, w, h, wall, roof, windows = 1 }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="2" fill={wall} />
      <path d={`M${x - 8} ${y + 2} L${x + w / 2} ${y - h * 0.62} L${x + w + 8} ${y + 2} Z`} fill={roof} />
      <path
        d={`M${x - 8} ${y + 2} L${x + w / 2} ${y - h * 0.62} L${x + w + 8} ${y + 2} Q${x + w / 2} ${y - 7} ${x - 8} ${y + 2} Z`}
        fill="#F5EBD8"
        opacity="0.92"
      />
      {Array.from({ length: windows }, (_, i) => {
        const gap = w / (windows + 1);
        const wx = x + gap * (i + 1) - 7;
        return (
          <g key={i}>
            <rect className="window-glow" style={{ animationDelay: `${i * -1.3}s` }} x={wx} y={y + h * 0.28} width="14" height="16" rx="2" fill="#FFD98A" />
            <path d={`M${wx + 7} ${y + h * 0.28} V${y + h * 0.28 + 16} M${wx} ${y + h * 0.28 + 8} H${wx + 14}`} stroke={wall} strokeWidth="1.2" />
          </g>
        );
      })}
      <rect x={x + w / 2 - 6} y={y + h - 22} width="12" height="22" rx="2" fill="#47352E" />
    </g>
  );
}

function Pine({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-2" y="0" width="4" height="8" fill="#47352E" />
      <path d="M0 -34 L12 -10 H-12 Z" fill="#1F5446" />
      <path d="M0 -24 L15 2 H-15 Z" fill="#256655" />
      <path d="M0 -34 L5 -25 Q0 -22 -5 -25 Z" fill="#F5EBD8" opacity="0.85" />
    </g>
  );
}

export function VillageSVG() {
  return (
    <svg viewBox="0 0 400 260" className="village-svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="vsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0E2A24" />
          <stop offset="100%" stopColor="#285447" />
        </linearGradient>
        <radialGradient id="vmoon" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5EBD8" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#F5EBD8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="vlamp" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD98A" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#FFD98A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="260" fill="url(#vsky)" />
      <circle cx="340" cy="52" r="46" fill="url(#vmoon)" />
      <circle cx="340" cy="52" r="17" fill="#F5EBD8" />
      <circle cx="334" cy="48" r="17" fill="#173B32" opacity="0.18" />
      {/* back hills */}
      <path d="M0 176 Q70 140 150 168 T300 158 T400 172 L400 260 L0 260 Z" fill="#B9C8C0" opacity="0.55" />
      <Pine x={30} y={178} s={0.8} />
      <Pine x={52} y={184} s={1} />
      <Pine x={358} y={178} s={0.9} />
      <Pine x={382} y={186} s={0.75} />
      {/* houses */}
      <House x={66} y={168} w={62} h={46} wall="#8F3038" roof="#47352E" windows={2} />
      <House x={172} y={156} w={80} h={58} wall="#47352E" roof="#8F3038" windows={3} />
      <House x={288} y={170} w={56} h={44} wall="#2F7262" roof="#47352E" windows={1} />
      {/* ground */}
      <path d="M0 214 Q100 196 200 210 T400 206 L400 260 L0 260 Z" fill="#F5EBD8" />
      <path d="M170 260 Q196 232 206 214 L226 214 Q216 236 250 260 Z" fill="#E8DCC2" />
      {/* lamp */}
      <circle cx="150" cy="188" r="26" fill="url(#vlamp)" />
      <rect x="148.5" y="190" width="3" height="28" fill="#47352E" />
      <circle cx="150" cy="188" r="4.5" fill="#FFD98A" />
      <Pine x={110} y={228} s={1.15} />
      <Pine x={318} y={232} s={1.3} />
    </svg>
  );
}

/* ───────────────────────── Gift ───────────────────────── */

const GIFT_STYLES = [
  { box: "#8F3038", lid: "#A33C45", ribbon: "#C6A15B" },
  { box: "#2F7262", lid: "#3A8573", ribbon: "#F5EBD8" },
  { box: "#C6A15B", lid: "#D5B570", ribbon: "#8F3038" }
];

export function GiftSVG({ variant = 0, open = false, size = 110 }) {
  const s = GIFT_STYLES[variant % GIFT_STYLES.length];
  return (
    <svg viewBox="0 0 120 130" width={size} height={(size * 130) / 120} className={`gift-svg ${open ? "is-open" : ""}`} aria-hidden="true">
      {open && <circle cx="60" cy="50" r="46" fill="#FFD98A" opacity="0.22" />}
      <rect x="16" y="58" width="88" height="62" rx="5" fill={s.box} />
      <rect x="53" y="58" width="14" height="62" fill={s.ribbon} />
      <g className="gift-lid">
        <rect x="10" y="40" width="100" height="22" rx="5" fill={s.lid} />
        <rect x="53" y="40" width="14" height="22" fill={s.ribbon} />
        <path d="M60 40 Q40 14 34 30 Q32 40 60 40 Z" fill={s.ribbon} />
        <path d="M60 40 Q80 14 86 30 Q88 40 60 40 Z" fill={s.ribbon} />
        <circle cx="60" cy="38" r="6" fill={s.ribbon} stroke="#00000022" />
      </g>
    </svg>
  );
}

/* ───────────────────────── Envelope + wax seal ───────────────────────── */

export function EnvelopeSVG() {
  return (
    <svg viewBox="0 0 320 214" className="envelope-svg" aria-hidden="true">
      <defs>
        <linearGradient id="envbody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5EBD8" />
          <stop offset="100%" stopColor="#E8D9B8" />
        </linearGradient>
      </defs>
      <rect x="4" y="8" width="312" height="200" rx="10" fill="url(#envbody)" stroke="#C6A15B" strokeWidth="1.6" />
      <path d="M6 204 L130 108 M314 204 L190 108" stroke="#C6A15B" strokeWidth="1.2" opacity="0.6" />
      <path d="M5 10 L160 124 L315 10 Z" fill="#F8F0DF" stroke="#C6A15B" strokeWidth="1.6" strokeLinejoin="round" />
      <g className="wax-seal">
        <circle cx="160" cy="118" r="25" fill="#8F3038" />
        <circle cx="160" cy="118" r="25" fill="none" stroke="#00000030" strokeWidth="1.4" />
        <circle cx="160" cy="118" r="18.5" fill="none" stroke="#C6606A" strokeWidth="1.4" opacity="0.7" />
        <path d="M160 130 C148 122 148 109 156 109 C158.5 109 160 110.8 160 112.6 C160 110.8 161.5 109 164 109 C172 109 172 122 160 130 Z" fill="#E7A4AB" opacity="0.9" />
      </g>
    </svg>
  );
}

/* ───────────────────────── Light bulb ───────────────────────── */

export function BulbSVG({ color = "#FFD98A", lit = false, size = 44 }) {
  return (
    <svg viewBox="0 0 40 56" width={size} height={(size * 56) / 40} aria-hidden="true" className={`bulb-svg ${lit ? "is-lit" : ""}`}>
      <rect x="15" y="0" width="10" height="9" rx="2" fill="#47352E" />
      <rect x="13" y="7" width="14" height="6" rx="2" fill="#C6A15B" />
      <path d="M20 12 C8 12 6 26 12 36 C15 41 15 46 20 48 C25 46 25 41 28 36 C34 26 32 12 20 12 Z" fill={lit ? color : "#5C5048"} opacity={lit ? 1 : 0.75} />
      <ellipse cx="14.5" cy="22" rx="3" ry="5" fill="#fff" opacity={lit ? 0.5 : 0.18} transform="rotate(16 14.5 22)" />
    </svg>
  );
}
