import { useEffect, useRef, useState } from 'react';
import { content } from '../data/content';

export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);
  useEffect(() => () => { audioRef.current?.pause(); }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) { audio.pause(); setPlaying(false); return; }
    try { await audio.play(); setPlaying(true); } catch { setAvailable(false); setPlaying(false); }
  };

  return <div className="fixed right-4 top-4 z-30">
    <audio ref={audioRef} src={content.musicPath} loop preload="none" onEnded={() => setPlaying(false)} onError={() => setAvailable(false)} />
    <button onClick={toggle} disabled={!available} aria-pressed={playing} className="rounded-full border border-white/70 bg-white/75 px-4 py-2 text-xs font-semibold text-wine shadow-md backdrop-blur transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50" title={available ? content.musicLabel : content.musicMissingTitle}>
      {playing ? `♫  ${content.musicPauseLabel}` : `♫  ${content.musicPlayLabel}`}
    </button>
  </div>;
}
