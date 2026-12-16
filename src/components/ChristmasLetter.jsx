import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { letter } from "../content";
import { EnvelopeSVG } from "./Illustrations";

// Envelope with a wax seal → the letter slides out. Can be folded and reopened.
export default function ChristmasLetter({ open, onOpen, onClose }) {
  const reduce = useReducedMotion();
  const t = (d) => ({ duration: reduce ? 0.01 : d, ease: "easeInOut" });

  return (
    <div className="letter-stage">
      <div className="hearth-glow" aria-hidden="true" />
      <AnimatePresence mode="wait" initial={false}>
        {!open ? (
          <motion.button
            key="envelope"
            type="button"
            className="envelope"
            onClick={onOpen}
            aria-label={letter.sealLabel}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -26, scale: 1.04 }}
            transition={t(0.4)}
            whileHover={reduce ? undefined : { y: -4 }}
            whileTap={reduce ? undefined : { scale: 0.98 }}
          >
            <EnvelopeSVG />
            <span className="envelope-hint">{letter.closedHint}</span>
          </motion.button>
        ) : (
          <motion.article
            key="letter"
            className="letter"
            aria-label="Your letter"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 60, scaleY: 0.85, rotateX: -14 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scaleY: 1, rotateX: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 40, scaleY: 0.9 }}
            transition={t(0.65)}
            style={{ transformOrigin: "50% 0%" }}
          >
            <h2>{letter.greeting}</h2>
            {letter.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduce ? 0 : 0.35 + i * 0.16, duration: reduce ? 0.01 : 0.5 }}
              >
                {p}
              </motion.p>
            ))}
            <span className="letter-seal" aria-hidden="true" />
            <button type="button" className="text-button" onClick={onClose}>
              {letter.closeLabel}
            </button>
          </motion.article>
        )}
      </AnimatePresence>
      {!open ? <span className="sr-only">{letter.reopenLabel}</span> : null}
    </div>
  );
}
