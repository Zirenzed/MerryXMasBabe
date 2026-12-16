import ChapterHeading from "./ChapterHeading";
import GiftBox from "./GiftBox";
import { gifts } from "../content";

export default function ChapterSix({ data, companion, opened, onOpen }) {
  const done = opened.length === gifts.length;
  return (
    <div className="chapter">
      <ChapterHeading index={5} kicker={data.kicker} title={data.title} subtitle={data.subtitle} />
      {companion}

      <div className="gift-grid">
        {gifts.map((g, i) => (
          <GiftBox key={i} gift={g} index={i} opened={opened.includes(i)} onOpen={onOpen} />
        ))}
      </div>

      <p className={`counter ${done ? "is-done" : ""}`} aria-live="polite">
        {done ? "All three opened ✦ the last chapter is unlocked" : `${opened.length} / ${gifts.length} gifts opened`}
      </p>
    </div>
  );
}
