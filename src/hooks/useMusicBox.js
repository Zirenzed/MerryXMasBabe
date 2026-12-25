import { useCallback, useEffect, useRef, useState } from "react";

// A tiny music box built with the Web Audio API — no audio files needed.
// Plays "We Wish You a Merry Christmas" (traditional, public domain).
// Audio only ever starts from a click/tap (browser autoplay rules + our rules).

const N = {
  G3: 196.0, A3: 220.0, B3: 246.94, C4: 261.63, D4: 293.66, E4: 329.63,
  F4: 349.23, Fs4: 369.99, G4: 392.0, A4: 440.0, B4: 493.88, C5: 523.25, D5: 587.33
};

// [note, beats]
const TUNE = [
  ["D4", 1], ["G4", 1], ["G4", 0.5], ["A4", 0.5], ["G4", 0.5], ["Fs4", 0.5], ["E4", 1], ["E4", 1],
  ["E4", 1], ["A4", 1], ["A4", 0.5], ["B4", 0.5], ["A4", 0.5], ["G4", 0.5], ["Fs4", 1], ["D4", 1],
  ["D4", 1], ["B4", 1], ["B4", 0.5], ["C5", 0.5], ["B4", 0.5], ["A4", 0.5], ["G4", 1], ["E4", 1],
  ["D4", 0.5], ["D4", 0.5], ["E4", 1], ["A4", 1], ["Fs4", 1], ["G4", 2], [null, 2]
];

const BPM = 96;

// Put your own song at public/music/christmas.mp3 (see README).
// If that file is missing, the built-in music box tune plays instead.
const FILE_URL = `${import.meta.env.BASE_URL}music/christmas.mp3`;
const FILE_VOLUME = 0.5;

export function useMusicBox() {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef(null);
  const gainRef = useRef(null);
  const timerRef = useRef(null);
  const stepRef = useRef(0);
  const audioRef = useRef(null);
  const fileOkRef = useRef(null); // null = unknown, true/false after first try

  const stopTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const playNote = useCallback((freq, dur) => {
    const ctx = ctxRef.current;
    if (!ctx || !freq) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = "sine";
    osc2.type = "triangle";
    osc.frequency.value = freq;
    osc2.frequency.value = freq * 2;
    env.gain.setValueAtTime(0, now);
    env.gain.linearRampToValueAtTime(0.5, now + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0008, now + Math.max(dur, 0.6) + 0.9);
    osc.connect(env);
    const mix = ctx.createGain();
    mix.gain.value = 0.18;
    osc2.connect(mix);
    mix.connect(env);
    env.connect(gainRef.current);
    osc.start(now);
    osc2.start(now);
    osc.stop(now + dur + 1.6);
    osc2.stop(now + dur + 1.6);
  }, []);

  const tick = useCallback(() => {
    const [name, beats] = TUNE[stepRef.current % TUNE.length];
    const secs = (60 / BPM) * beats;
    playNote(name ? N[name] : null, secs);
    stepRef.current += 1;
    timerRef.current = setTimeout(tick, secs * 1000);
  }, [playNote]);

  const startSynth = useCallback(async () => {
    if (!ctxRef.current) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctxRef.current = new AC();
      gainRef.current = ctxRef.current.createGain();
      gainRef.current.gain.value = 0.16;
      gainRef.current.connect(ctxRef.current.destination);
    }
    if (ctxRef.current.state === "suspended") await ctxRef.current.resume();
    stopTimer();
    tick();
    setPlaying(true);
  }, [tick]);

  const start = useCallback(async () => {
    if (fileOkRef.current !== false) {
      if (!audioRef.current) {
        const a = new Audio(FILE_URL);
        a.loop = true;
        a.volume = FILE_VOLUME;
        audioRef.current = a;
      }
      try {
        await audioRef.current.play();
        fileOkRef.current = true;
        setPlaying(true);
        return;
      } catch (e) {
        if (e && e.name === "NotAllowedError") return;
        fileOkRef.current = false; // no usable file → music box
        audioRef.current = null;
      }
    }
    await startSynth();
  }, [startSynth]);

  const stop = useCallback(() => {
    if (audioRef.current) audioRef.current.pause();
    stopTimer();
    if (ctxRef.current && ctxRef.current.state === "running") ctxRef.current.suspend();
    setPlaying(false);
  }, []);

  const toggle = useCallback(() => (playing ? stop() : start()), [playing, start, stop]);

  useEffect(() => () => {
    stopTimer();
    if (audioRef.current) audioRef.current.pause();
    if (ctxRef.current) ctxRef.current.close();
  }, []);

  return { playing, toggle };
}
