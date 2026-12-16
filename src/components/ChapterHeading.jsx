export default function ChapterHeading({ index, total = 7, kicker, title, subtitle }) {
  return (
    <header className="chapter-heading">
      <p className="chapter-count">
        CHAPTER {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        {kicker ? <span className="sr-only"> — {kicker}</span> : null}
      </p>
      <h1>{title}</h1>
      {subtitle ? <p className="subtitle">{subtitle}</p> : null}
    </header>
  );
}
