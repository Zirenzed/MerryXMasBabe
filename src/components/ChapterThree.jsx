import ChapterHeading from "./ChapterHeading";
import ChristmasLetter from "./ChristmasLetter";

export default function ChapterThree({ data, companion, letterOpen, onOpenLetter, onCloseLetter }) {
  return (
    <div className="chapter">
      <ChapterHeading index={2} kicker={data.kicker} title={data.title} subtitle={data.subtitle} />
      {companion}
      <ChristmasLetter open={letterOpen} onOpen={onOpenLetter} onClose={onCloseLetter} />
    </div>
  );
}
