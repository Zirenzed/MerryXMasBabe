import { useMemo } from "react";
import { useReducedMotion } from "framer-motion";

// Deterministic pseudo-random so flakes don't jump around between renders.
const rand = (i, salt) => {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export default function Snowfall({ count = 42 }) {
  const reduce = useReducedMotion();
  const flakes = useMemo(
    () =>
      Array.from({ length: reduce ? 18 : count }, (_, i) => ({
        left: rand(i, 1) * 100,
        size: 2 + rand(i, 2) * 4,
        duration: 9 + rand(i, 3) * 11,
        delay: -rand(i, 4) * 20,
        drift: (rand(i, 5) - 0.5) * 80,
        opacity: 0.35 + rand(i, 6) * 0.5,
        top: rand(i, 7) * 100
      })),
    [count, reduce]
  );

  return (
    <div className={`snow ${reduce ? "snow-still" : ""}`} aria-hidden="true">
      {flakes.map((f, i) => (
        <span
          key={i}
          style={{
            left: `${f.left}%`,
            top: reduce ? `${f.top}%` : undefined,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            "--drift": `${f.drift}px`
          }}
        />
      ))}
    </div>
  );
}
