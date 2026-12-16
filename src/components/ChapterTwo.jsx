import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ChapterHeading from "./ChapterHeading";
import { StarGlyph, VillageSVG } from "./Illustrations";
import Sparkles from "./Sparkles";
import { stars } from "../content";

// A snowy village. Tap the glowing stars to read little notes.
export default function ChapterTwo({ data, companion, found, active, onFind }) {
  const reduce = useReducedMotion();
  const current = active != null ? stars[active] : null;

  return (
    <div className="chapter">
      <ChapterHeading index={1} kicker={data.kicker} title={data.title} subtitle={data.subtitle} />
      {companion}

      <div className="village">
        <VillageSVG />
        {stars.map((s, i) => {
          const seen = found.includes(i);
          return (
            <button
              key={i}
              type="button"
              className={`star-button ${seen ? "is-seen" : ""} ${active === i ? "is-active" : ""}`}
              style={{ left: `${s.x}%`, top: `${s.y}%`, "--d": `${i * -0.7}s` }}
              onClick={() => onFind(i)}
              aria-pressed={active === i}
              aria-label={`Glowing star ${i + 1} of ${stars.length}${seen ? ", already read" : ""}`}
            >
              <StarGlyph size={34} color={seen ? "#F5EBD8" : "#FFD98A"} />
              {active === i ? <Sparkles radius={34} /> : null}
            </button>
          );
        })}
      </div>

      <div className="reveal-panel" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {current ? (
            <motion.div
              key={active}
              className="reveal-card"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0.01 : 0.35 }}
            >
              <h2>{current.title}</h2>
              <p>{current.text}</p>
            </motion.div>
          ) : (
            <motion.p key="hint" className="reveal-hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              Tap a glowing star ✦
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      <p className="counter">
        {found.length} / {stars.length} stars found
      </p>
    </div>
  );
}
