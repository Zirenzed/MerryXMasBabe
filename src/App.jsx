import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { chapters, gifts, puppyAllGifts, puppyCheers, site } from "./content";
import { useMusicBox } from "./hooks/useMusicBox";
import Snowfall from "./components/Snowfall";
import FairyLights from "./components/FairyLights";
import LoadingScreen from "./components/LoadingScreen";
import MusicToggle from "./components/MusicToggle";
import PuppyCompanion from "./components/PuppyCompanion";
import ChapterNavigation from "./components/ChapterNavigation";
import ChapterOne from "./components/ChapterOne";
import ChapterTwo from "./components/ChapterTwo";
import ChapterThree from "./components/ChapterThree";
import ChapterFour from "./components/ChapterFour";
import ChapterFive from "./components/ChapterFive";
import ChapterSix from "./components/ChapterSix";
import ChapterSeven from "./components/ChapterSeven";

const LAST = chapters.length - 1;

function App() {
  const reduce = useReducedMotion();
  const music = useMusicBox();

  const [ready, setReady] = useState(false);
  const [chapter, setChapter] = useState(0);

  // Everything below lives in memory only — nothing is saved or sent anywhere.
  const [starsFound, setStarsFound] = useState([]);
  const [activeStar, setActiveStar] = useState(null);
  const [letterOpen, setLetterOpen] = useState(false);
  const [ornamentsOpened, setOrnamentsOpened] = useState([]);
  const [activeOrnament, setActiveOrnament] = useState(null);
  const [lightsLit, setLightsLit] = useState([]);
  const [giftsOpened, setGiftsOpened] = useState([]);

  const [mood, setMood] = useState("idle");
  const [bubble, setBubble] = useState(chapters[0].puppy);

  const moodTimer = useRef(null);
  const cheerIndex = useRef(0);
  const sectionRef = useRef(null);
  const firstRender = useRef(true);

  /* short, elegant loading screen */
  useEffect(() => {
    const wait = reduce ? 700 : 1700;
    const timer = setTimeout(() => setReady(true), wait);
    return () => clearTimeout(timer);
  }, [reduce]);

  /* the puppy reacts, then settles back down */
  const react = useCallback((line) => {
    const text = line || puppyCheers[cheerIndex.current % puppyCheers.length];
    cheerIndex.current += 1;
    setBubble(text);
    setMood("cheer");
    clearTimeout(moodTimer.current);
    moodTimer.current = setTimeout(() => setMood("idle"), 1600);
  }, []);

  useEffect(() => () => clearTimeout(moodTimer.current), []);

  /* new chapter → puppy has a new line, scroll up, move focus for screen readers */
  useEffect(() => {
    setBubble(chapters[chapter].puppy);
    setMood(chapter === LAST ? "cheer" : "idle");
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    sectionRef.current?.focus({ preventScroll: true });
  }, [chapter, reduce]);

  const giftsDone = giftsOpened.length === gifts.length;
  const locked = chapter === 5 && !giftsDone;

  const goNext = useCallback(() => {
    if (chapter === 5 && giftsOpened.length < gifts.length) return;
    setChapter((c) => Math.min(c + 1, LAST));
  }, [chapter, giftsOpened.length]);

  const goPrevious = useCallback(() => setChapter((c) => Math.max(c - 1, 0)), []);

  const replay = useCallback(() => {
    setStarsFound([]);
    setActiveStar(null);
    setLetterOpen(false);
    setOrnamentsOpened([]);
    setActiveOrnament(null);
    setLightsLit([]);
    setGiftsOpened([]);
    setChapter(0);
  }, []);

  /* keyboard: ← → move between chapters */
  useEffect(() => {
    const onKey = (e) => {
      if (!ready || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowRight" && chapter < LAST) goNext();
      if (e.key === "ArrowLeft") goPrevious();
      if (e.key === "Escape" && chapter === 2) setLetterOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ready, chapter, goNext, goPrevious]);

  /* chapter interactions */
  const findStar = (i) => {
    setActiveStar(i);
    setStarsFound((s) => (s.includes(i) ? s : [...s, i]));
    react();
  };
  const openLetter = () => {
    setLetterOpen(true);
    react("เปิดแล้ว! อ่านช้า ๆ นะ 💌");
  };
  const openOrnament = (i) => {
    setActiveOrnament(i);
    setOrnamentsOpened((o) => (o.includes(i) ? o : [...o, i]));
    react();
  };
  const toggleLight = (i) => {
    setLightsLit((l) => (l.includes(i) ? l.filter((x) => x !== i) : [...l, i]));
    if (!lightsLit.includes(i)) react();
  };
  const openGift = (i) => {
    const next = giftsOpened.includes(i) ? giftsOpened : [...giftsOpened, i];
    setGiftsOpened(next);
    react(next.length === gifts.length ? puppyAllGifts : undefined);
  };

  const companion = <PuppyCompanion mood={mood} message={bubble} size={chapter === 0 ? 118 : 92} />;
  const data = chapters[chapter];

  const nextLabel =
    chapter === 5 ? (giftsDone ? data.buttonReady : data.button) : data.button;

  const renderChapter = () => {
    switch (chapter) {
      case 0:
        return <ChapterOne data={data} companion={companion} />;
      case 1:
        return <ChapterTwo data={data} companion={companion} found={starsFound} active={activeStar} onFind={findStar} />;
      case 2:
        return (
          <ChapterThree
            data={data}
            companion={companion}
            letterOpen={letterOpen}
            onOpenLetter={openLetter}
            onCloseLetter={() => setLetterOpen(false)}
          />
        );
      case 3:
        return (
          <ChapterFour data={data} companion={companion} opened={ornamentsOpened} active={activeOrnament} onOpen={openOrnament} />
        );
      case 4:
        return <ChapterFive data={data} companion={companion} lit={lightsLit} onLight={toggleLight} />;
      case 5:
        return <ChapterSix data={data} companion={companion} opened={giftsOpened} onOpen={openGift} />;
      default:
        return <ChapterSeven data={data} mood={mood} />;
    }
  };

  return (
    <>
      <AnimatePresence>{!ready && <LoadingScreen key="loading" />}</AnimatePresence>

      <div className="app" aria-hidden={!ready ? true : undefined}>
        <div className="sky" aria-hidden="true" />
        <Snowfall />
        <FairyLights />
        <div className="hearth-floor" aria-hidden="true" />

        <header className="topbar">
          <div className="brand">✦ {site.brand}</div>
          <MusicToggle playing={music.playing} onToggle={music.toggle} />
        </header>

        <main className="story">
          <div className="progress-line" aria-hidden="true">
            <div style={{ width: `${((chapter + 1) / chapters.length) * 100}%` }} />
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.section
              key={chapter}
              ref={sectionRef}
              tabIndex={-1}
              className="chapter-wrap"
              aria-label={`Chapter ${chapter + 1}: ${data.kicker}`}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 26, filter: "blur(4px)" }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -18, filter: "blur(3px)" }}
              transition={{ duration: reduce ? 0.01 : 0.55, ease: "easeInOut" }}
            >
              {renderChapter()}
            </motion.section>
          </AnimatePresence>

          <ChapterNavigation
            index={chapter}
            total={chapters.length}
            nextLabel={chapter === LAST ? data.button : nextLabel}
            nextDisabled={locked}
            nextHint="Open all three presents to unlock the last chapter."
            isLast={chapter === LAST}
            onPrevious={goPrevious}
            onNext={goNext}
            onReplay={replay}
          />
        </main>

        <footer className="footer">{site.footer} ✦</footer>
      </div>
    </>
  );
}

export default App;
