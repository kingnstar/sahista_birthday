import { motion, useReducedMotion } from 'framer-motion';
import { content, type QuizQuestion } from '../data/content';

type Props = { question: QuizQuestion; number: number; onAnswer: (answer: string) => void };

export default function QuestionCard({ question, number, onAnswer }: Props) {
  const reduce = useReducedMotion();
  return <motion.section key={number} initial={{ opacity: 0, x: reduce ? 0 : 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: reduce ? 0 : -24 }} transition={{ duration: .35 }} className="glass rounded-[1.75rem] p-5 sm:p-8">
    <p className="mb-4 text-[10px] font-semibold uppercase tracking-[.24em] text-rose">{content.quizEyebrow}</p>
    <h2 className="font-display text-2xl font-semibold leading-snug text-wine sm:text-3xl">{question.prompt}</h2>
    <p className="mb-6 mt-3 text-sm text-wine/60">{content.quizHelper}</p>
    <div className="grid gap-3" role="group" aria-label={question.prompt}>
      {question.options.map((option, index) => <motion.button key={option} whileHover={reduce ? undefined : { y: -2 }} whileTap={{ scale: .985 }} onClick={() => onAnswer(option)} className="flex min-h-[58px] w-full items-center gap-3 rounded-2xl border border-rose/15 bg-white/65 px-4 py-3 text-left text-sm leading-6 text-wine transition hover:border-rose/50 hover:bg-white focus-visible:outline-offset-2">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blush text-xs font-semibold text-rose">{String.fromCharCode(65 + index)}</span>{option}
      </motion.button>)}
    </div>
  </motion.section>;
}
