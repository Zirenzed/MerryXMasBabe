import { BulbSVG } from "./Illustrations";

const COLORS = ["#FFD98A", "#FF9AA2", "#F5EBD8", "#9FE0C3", "#FFC27A"];

// One bulb on the string. Lighting it reveals its promise.
export default function PromiseLight({ index, lit, onLight }) {
  const color = COLORS[index % COLORS.length];
  return (
    <button
      type="button"
      className={`promise-light ${lit ? "is-lit" : ""}`}
      style={{ "--bulb": color, "--i": index }}
      onClick={() => onLight(index)}
      aria-pressed={lit}
      aria-label={lit ? `Light ${index + 1}, lit` : `Light up bulb ${index + 1} of 5`}
    >
      <span className="bulb-wire" aria-hidden="true" />
      <BulbSVG color={color} lit={lit} size={42} />
    </button>
  );
}
