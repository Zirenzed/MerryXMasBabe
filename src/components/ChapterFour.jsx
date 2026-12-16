import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ChapterHeading from "./ChapterHeading";
import { OrnamentIcon, TreeSVG } from "./Illustrations";
import Sparkles from "./Sparkles";
import { ornaments } from "../content";

// Positions are percentages of the tree artwork (viewBox 220 × 280).
const SPOTS = [
  [110, 82],
  [80, 140],
  [142, 146],
  [62, 206],
  [158, 208]
];

export default function ChapterFour({ data, companion, opened, active, onOpen }) {
  const reduce = useReducedMotion();
  const current = active != null ? ornaments[active] : null;

  return (
    <div className="chapter">
      <ChapterHeading index={3} kicker={data.kicker} title={data.title} subtitle={data.subtitle} />
      {companion}

      <div className="ornament-tree">
        <TreeSVG decorated={false} />
        {ornaments.map((o, i) => {
          const [x, y] = SPOTS[i % SPOTS.length];
          const seen = opened.includes(i);
          return (
            <button
              key={i}
              type="button"
              className={`ornament-button ${seen ? "is-seen" : ""} ${active === i ? "is-active" : ""}`}
              style={{ left: `${(x / 220) * 100}%`, top: `${(y / 280) * 100}%`, "--d": `${i * -0.6}s` }}
              onClick={() => onOpen(i)}
              aria-pressed={active === i}
              aria-label={`Ornament ${i + 1} of ${ornaments.length}${seen ? ", already opened" : ""}`}
            >
              <OrnamentIcon icon={o.icon} color={o.color} size={34} />
              {active === i ? <Sparkles radius={30} /> : null}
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
              Tap an ornament to open it ✦
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      <p className="counter">
        {opened.length} / {ornaments.length} ornaments opened
      </p>
    </div>
  );
}
