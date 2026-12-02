import { motion, useReducedMotion } from 'framer-motion';
import { content } from '../data/content';

type Props = { onBegin: () => void };

export default function Intro({ onBegin }: Props) {
  const reduce = useReducedMotion();
  return <motion.main initial={{ opacity: 0, y: reduce ? 0 : 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduce ? 0 : -12 }} transition={{ duration: .65 }} className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-xl items-center px-5 py-12">
    <section className="glass w-full rounded-[2rem] px-6 py-12 text-center sm:px-12 sm:py-16">
      <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-rose/10 text-2xl text-rose" aria-hidden="true">♡</div>
      <p className="mb-4 text-[10px] font-semibold uppercase tracking-[.28em] text-rose">{content.introEyebrow}</p>
      <p className="mb-2 font-script text-3xl text-rose">{content.introAccent}</p>
      <h1 className="font-display text-4xl font-semibold leading-tight text-wine sm:text-5xl">{content.introTitle}</h1>
      <p className="mx-auto mt-5 max-w-sm text-sm leading-7 text-wine/75">{content.introSubtitle}</p>
      <div className="my-8 flex items-center justify-center gap-3 text-gold" aria-hidden="true"><span className="h-px w-12 bg-gold/50"/>♡<span className="h-px w-12 bg-gold/50"/></div>
      <button onClick={onBegin} className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-wine px-8 py-3 text-sm font-semibold text-cream shadow-lg shadow-wine/20 transition hover:-translate-y-0.5 hover:bg-[#7b465b] active:scale-95 focus-visible:outline-offset-4">
        {content.beginLabel}<span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
      </button>
      <p className="mt-8 font-script text-2xl text-rose">With all my love, {content.myName}</p>
    </section>
  </motion.main>;
}
