import { motion, useReducedMotion } from 'framer-motion';
import { content } from '../data/content';

type Props = { thought: string; answer: string; onNext: () => void; isLast: boolean };

export default function ThoughtCard({ thought, answer, onNext, isLast }: Props) {
  const reduce = useReducedMotion();
  return <motion.section initial={{ opacity: 0, y: reduce ? 0 : 14 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-[1.75rem] p-6 text-center sm:p-9">
    <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-rose/10 text-2xl text-rose" aria-hidden="true">♡</div>
    <p className="mb-3 text-[10px] font-semibold uppercase tracking-[.24em] text-rose">{content.thoughtHeading}</p>
    <p className="mx-auto mb-4 max-w-md rounded-xl bg-white/45 px-4 py-3 text-sm italic leading-6 text-wine/70">“{answer}”</p>
    <p className="font-display text-xl leading-relaxed text-wine sm:text-2xl">{thought}</p>
    <button onClick={onNext} className="mt-8 min-h-12 rounded-full bg-wine px-8 py-3 text-sm font-semibold text-cream shadow-lg shadow-wine/20 transition hover:-translate-y-0.5 hover:bg-[#7b465b] active:scale-95">{isLast ? content.finishLabel : content.nextLabel} →</button>
  </motion.section>;
}
