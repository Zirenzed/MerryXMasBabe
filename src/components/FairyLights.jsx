const COLORS = ["#FFD98A", "#F5EBD8", "#FF9AA2", "#FFD98A", "#FFE9B8"];

// A decorative string of warm lights across the top of the page.
export default function FairyLights() {
  const bulbs = Array.from({ length: 14 }, (_, i) => {
    const t = (i + 0.5) / 14;
    const x = t * 1000;
    const y = 14 + Math.sin(t * Math.PI * 4) * 0 + 22 * Math.sin(t * Math.PI * 7 - 0.4) * 0.5 + 16;
    return { x, y, c: COLORS[i % COLORS.length], d: i * -0.43 };
  });
  return (
    <svg className="fairy-lights" viewBox="0 0 1000 70" preserveAspectRatio="none" aria-hidden="true">
      <path
        d={`M0 12 ${bulbs.map((b, i) => `Q${b.x - 36} ${b.y - 6} ${b.x} ${b.y - 8}`).join(" ")} L1000 12`}
        stroke="#47352E"
        strokeWidth="1.6"
        fill="none"
        opacity="0.7"
      />
      {bulbs.map((b, i) => (
        <g key={i} className="fl-bulb" style={{ animationDelay: `${b.d}s` }}>
          <circle cx={b.x} cy={b.y + 4} r="13" fill={b.c} opacity="0.16" />
          <ellipse cx={b.x} cy={b.y + 4} rx="4.2" ry="6" fill={b.c} />
        </g>
      ))}
    </svg>
  );
}
