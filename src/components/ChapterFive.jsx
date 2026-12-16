import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ChapterHeading from "./ChapterHeading";
import PromiseLight from "./PromiseLight";
import { promises } from "../content";

// Five bulbs on a string. Each lit bulb adds its promise to the list below.
export default function ChapterFive({ data, companion, lit, onLight }) {
  const reduce = useReducedMotion();
  return (
    <div className="chapter">
      <ChapterHeading index={4} kicker={data.kicker} title={data.title} subtitle={data.subtitle} />
      {companion}

      <div className="light-string">
        <svg className="string-wire" viewBox="0 0 500 40" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 8 Q50 36 100 8 T200 8 T300 8 T400 8 T500 8" stroke="#47352E" strokeWidth="2" fill="none" />
        </svg>
        {promises.map((_, i) => (
          <PromiseLight key={i} index={i} lit={lit.includes(i)} onLight={onLight} />
        ))}
      </div>

      <div className="promise-stack" aria-live="polite">
        {lit.length === 0 ? <p className="reveal-hint">Tap a bulb to light it ✦</p> : null}
        <AnimatePresence initial={false}>
          {[...lit]
            .sort((a, b) => a - b)
            .map((i) => (
              <motion.p
                key={i}
                className="promise-card"
                layout={!reduce}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduce ? 0.01 : 0.4 }}
              >
                <span aria-hidden="true">✦</span>
                {promises[i]}
              </motion.p>
            ))}
        </AnimatePresence>
      </div>
      <p className="counter">
        {lit.length} / {promises.length} lights glowing
      </p>
    </div>
  );
}
