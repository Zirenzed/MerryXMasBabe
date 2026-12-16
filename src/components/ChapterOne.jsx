import ChapterHeading from "./ChapterHeading";
import { TreeSVG } from "./Illustrations";

// Opening scene: a snowy night, a glowing tree, and the puppy.
export default function ChapterOne({ data, companion }) {
  return (
    <div className="chapter chapter-one">
      <ChapterHeading index={0} kicker={data.kicker} title={data.title} subtitle={data.subtitle} />
      <div className="night-scene">
        <span className="moon" aria-hidden="true" />
        <div className="scene-tree">
          <TreeSVG />
        </div>
        <div className="scene-puppy">{companion}</div>
        <div className="scene-snow" aria-hidden="true" />
      </div>
    </div>
  );
}
