import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { motion, useReducedMotion } from 'framer-motion';
import { content } from '../data/content';
import Gallery from './Gallery';

type Props = { onReplay: () => void };

export default function FinalLetter({ onReplay }: Props) {
  const reduce = useReducedMotion();
  const [visibleText, setVisibleText] = useState(reduce ? content.finalLetter : '');

  useEffect(() => {
    if (!reduce) confetti({ particleCount: 110, spread: 75, origin: { y: .62 }, colors: ['#bd7184', '#e7c58b', '#fff4e8', '#8a4b61'] });
    if (reduce) return;
    let index = 0;
    const timer = window.setInterval(() => {
      index = Math.min(index + 3, content.finalLetter.length);
      setVisibleText(content.finalLetter.slice(0, index));
      if (index >= content.finalLetter.length) window.clearInterval(timer);
    }, 17);
    return () => window.clearInterval(timer);
  }, [reduce]);

  return <motion.main initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 mx-auto min-h-[100svh] w-full max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
    <article className="glass rounded-[2rem] p-6 sm:p-12">
      <header className="mb-8 text-center">
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[.28em] text-rose">{content.finalEyebrow}</p>
        <div className="mb-3 text-3xl text-rose" aria-hidden="true">♡</div>
        <h1 className="font-display text-3xl font-semibold leading-tight text-wine sm:text-4xl">{content.finalHeading}</h1>
        <p className="mt-3 font-script text-2xl text-rose">{content.finalSubtitle}</p>
      </header>
      <div className="whitespace-pre-wrap font-sans text-sm leading-8 text-wine/90 sm:text-base sm:leading-9" aria-live="polite">{visibleText}<span className="ml-0.5 inline-block h-4 w-px animate-pulse bg-rose" aria-hidden="true" /></div>
      {visibleText.length === content.finalLetter.length && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .3 }}>
        <Gallery />
        <div className="mt-10 border-t border-rose/20 pt-8 text-center">
          <p className="font-script text-4xl leading-tight text-rose">{content.finalSignOff}</p>
          <p className="mt-3 font-display text-xl text-wine">{content.closingLine}</p>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[.2em] text-wine/55">With love, {content.myName} ♥</p>
          <button onClick={onReplay} className="mt-8 min-h-11 rounded-full border border-rose/30 px-6 py-2.5 text-xs font-semibold text-wine transition hover:bg-rose/10">↻ {content.replayLabel}</button>
        </div>
      </motion.div>}
    </article>
  </motion.main>;
}
