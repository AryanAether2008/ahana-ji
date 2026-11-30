import { useCallback, useEffect, useRef, useState } from 'react';

/* ======================================================================
   BACKGROUND MUSIC
   To use your own song:
   1. Drop an audio file (mp3, ogg, m4a...) into the "public/music/" folder.
   2. Name it exactly: bgm.mp3
   That's it — it plays softly on loop across the whole site.
   Until you add a file, a gentle piano melody generated in the browser
   plays instead, so the music button works right away.
   ====================================================================== */
const MUSIC_FILE = 'music/bgm.mp3';

/* ---------------------------------------------------------------
   Fallback melody, generated in the browser (no file needed).
---------------------------------------------------------------- */
function useFallbackChimes() {
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  const stop = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => undefined);
      ctxRef.current = null;
    }
  }, []);

  const start = useCallback(() => {
    const Ctx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    const ctx = new Ctx();
    ctxRef.current = ctx;

    const master = ctx.createGain();
    master.gain.value = 0.5;
    master.connect(ctx.destination);

    // soft dreamy piano-ish arpeggio
    const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
    let step = 0;

    const playNote = () => {
      const now = ctx.currentTime;
      const freq = notes[[0, 2, 4, 5, 3, 1][step % 6]] * (step % 12 < 6 ? 1 : 0.5);
      step += 1;

      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.09, now + 0.6);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);

      osc.connect(gain);
      gain.connect(master);
      osc.start(now);
      osc.stop(now + 2.8);
    };

    playNote();
    timerRef.current = window.setInterval(playNote, 1200);
    return ctx;
  }, []);

  useEffect(() => () => stop(), [stop]);
  return { start, stop };
}

export function useBgm() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileMissingRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const fallback = useFallbackChimes();

  // Probe whether a real music file exists (once, on load).
  useEffect(() => {
    const audio = new Audio();
    audio.volume = 0.35;
    audio.loop = true;
    audio.src = MUSIC_FILE;
    audioRef.current = audio;
    const probe = () => {
      fileMissingRef.current = false;
    };
    const fail = () => {
      fileMissingRef.current = true;
    };
    audio.addEventListener('canplay', probe);
    audio.addEventListener('error', fail);
    return () => {
      audio.pause();
      audio.removeEventListener('canplay', probe);
      audio.removeEventListener('error', fail);
    };
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const useFile = !fileMissingRef.current;
    if (playing) {
      audio.pause();
      fallback.stop();
      setPlaying(false);
      return;
    }

    if (useFile) {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {
          // couldn't play the file — fall back to generated chimes
          fileMissingRef.current = true;
          fallback.start();
          setPlaying(true);
        });
    } else {
      fallback.start();
      setPlaying(true);
    }
  }, [playing, fallback]);

  return { playing, toggle };
}
