import { ChevronLeft, ChevronRight, Gift, Heart } from "lucide-react";

export default function ChapterNavigation({
  index,
  total,
  nextLabel,
  nextDisabled,
  nextHint,
  isLast,
  onPrevious,
  onNext,
  onReplay
}) {
  return (
    <nav className="chapter-nav" aria-label="Story navigation">
      <div
        className="progress-dots"
        role="progressbar"
        aria-label="Story progress"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={index + 1}
        aria-valuetext={`Chapter ${index + 1} of ${total}`}
      >
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={i === index ? "dot current" : i < index ? "dot done" : "dot"} />
        ))}
      </div>

      <div className="nav-row">
        <button type="button" className="ghost-button" onClick={onPrevious} disabled={index === 0}>
          <ChevronLeft size={17} aria-hidden="true" /> Previous
        </button>

        {isLast ? (
          <button type="button" className="primary-button" onClick={onReplay}>
            <Heart size={16} aria-hidden="true" /> {nextLabel}
          </button>
        ) : (
          <button
            type="button"
            className="primary-button"
            onClick={onNext}
            disabled={nextDisabled}
            aria-describedby={nextDisabled && nextHint ? "next-hint" : undefined}
          >
            {index === 5 && !nextDisabled ? <Gift size={16} aria-hidden="true" /> : null}
            {nextLabel}
            <ChevronRight size={17} aria-hidden="true" />
          </button>
        )}
      </div>

      <p className="nav-count" aria-hidden="true">
        {index + 1} / {total}
      </p>
      {nextDisabled && nextHint ? (
        <p id="next-hint" className="visually-hidden">
          {nextHint}
        </p>
      ) : null}
    </nav>
  );
}
