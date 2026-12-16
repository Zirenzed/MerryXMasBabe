import { motion, useReducedMotion } from "framer-motion";

// A tiny burst of gold sparkles. Mount it to play it; skipped for reduced motion.
const ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export default function Sparkles({ radius = 46 }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <span className="sparkles" aria-hidden="true">
      {ANGLES.map((a, i) => {
        const rad = (a * Math.PI) / 180;
        return (
          <motion.i
            key={a}
            initial={{ x: 0, y: 0, opacity: 0, scale: 0.2 }}
            animate={{
              x: Math.cos(rad) * (radius + (i % 2) * 14),
              y: Math.sin(rad) * (radius + (i % 2) * 14),
              opacity: [0, 1, 0],
              scale: [0.2, 1, 0.3]
            }}
            transition={{ duration: 0.9, ease: "easeOut", delay: i * 0.02 }}
          />
        );
      })}
    </span>
  );
}
