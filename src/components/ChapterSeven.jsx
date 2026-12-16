import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import ChapterHeading from "./ChapterHeading";
import { PuppySVG, TreeSVG } from "./Illustrations";
import { finale } from "../content";

// Cinematic ending: the tree, two puppies, and the message revealed one line at a time.
export default function ChapterSeven({ data, mood }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? finale.lines.length : 0);

  useEffect(() => {
    if (reduce) {
      setShown(finale.lines.length);
      return undefined;
    }
    setShown(0);
    const timers = finale.lines.map((_, i) => setTimeout(() => setShown(i + 1), 1500 + i * 1900));
    return () => timers.forEach(clearTimeout);
  }, [reduce]);

  return (
    <div className="chapter chapter-seven">
      <div className="finale-scene">
        <div className="scene-tree finale-tree">
          <TreeSVG />
        </div>
        <div className="finale-puppies">
          <PuppySVG tone="brown" mood={mood} size={84} label="A brown and cream puppy" />
          <PuppySVG tone="cream" mood={mood} size={84} label="A cream puppy with a green scarf" />
        </div>
      </div>

      <ChapterHeading index={6} kicker={data.kicker} title={data.title} />

      <div className="finale-lines">
        {finale.lines.map((line, i) => (
          <motion.p
            key={i}
            className={i === finale.lines.length - 1 ? "handwritten" : ""}
            initial={false}
            animate={{ opacity: i < shown ? 1 : 0, y: i < shown ? 0 : 10 }}
            transition={{ duration: reduce ? 0.01 : 0.9 }}
          >
            {line}
          </motion.p>
        ))}
      </div>
    </div>
  );
}
