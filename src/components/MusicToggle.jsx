import { Volume2, VolumeX } from "lucide-react";
import { music as labels } from "../content";

// Plays a soft music-box tune. Audio only starts from this click/tap.
export default function MusicToggle({ playing, onToggle }) {
  return (
    <button
      type="button"
      className={`music-button ${playing ? "is-playing" : ""}`}
      onClick={onToggle}
      aria-pressed={playing}
      aria-label={playing ? labels.on : labels.off}
      title={playing ? labels.on : labels.off}
    >
      {playing ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
    </button>
  );
}
