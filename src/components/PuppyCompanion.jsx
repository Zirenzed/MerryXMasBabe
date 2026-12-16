import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PuppySVG } from "./Illustrations";

// The little guide. Shows a speech bubble and cheers when something is opened.
export default function PuppyCompanion({ mood = "idle", message, size = 104, align = "center" }) {
  const reduce = useReducedMotion();
  return (
    <div className={`puppy-companion align-${align}`}>
      <div className={`puppy-figure ${mood === "cheer" ? "is-cheer" : ""}`}>
        <PuppySVG mood={mood} size={size} label="A little puppy in a Christmas scarf" />
      </div>
      <div className="puppy-bubble" role="status" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={message}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.96 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.01 : 0.28 }}
          >
            {message}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
