import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { GiftSVG } from "./Illustrations";
import Sparkles from "./Sparkles";

// One wrapped present. Opens once and stays open for this visit.
export default function GiftBox({ gift, index, opened, onOpen }) {
  const reduce = useReducedMotion();
  return (
    <div className={`gift-card ${opened ? "is-opened" : ""}`}>
      <button
        type="button"
        className="gift-button"
        onClick={() => !opened && onOpen(index)}
        aria-label={opened ? `${gift.title} — opened` : `Open present ${index + 1} of 3`}
        aria-disabled={opened}
      >
        <span className="gift-art">
          <GiftSVG variant={index} open={opened} />
          {opened ? <Sparkles /> : null}
        </span>
        {!opened ? <span className="gift-tap">Tap to open</span> : null}
      </button>

      <div className="gift-reveal" aria-live="polite">
        <AnimatePresence>
          {opened ? (
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0.01 : 0.5, delay: reduce ? 0 : 0.25 }}
            >
              <p className="gift-kind">{gift.kind}</p>
              <h3>{gift.title}</h3>
              <p className="gift-text">{gift.text}</p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
