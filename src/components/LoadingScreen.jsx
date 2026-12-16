import { motion } from "framer-motion";
import { site } from "../content";
import { TreeSVG } from "./Illustrations";

export default function LoadingScreen() {
  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      role="status"
      aria-live="polite"
    >
      <div className="loading-tree">
        <TreeSVG decorated={false} />
      </div>
      <p className="loading-title">{site.loading}</p>
      <p className="loading-sub">{site.loadingSub}</p>
    </motion.div>
  );
}
