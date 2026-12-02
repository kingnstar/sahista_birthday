import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { content } from './data/content';
import FloatingHearts from './components/FloatingHearts';
import Intro from './components/Intro';
import ProgressBar from './components/ProgressBar';
import QuestionCard from './components/QuestionCard';
import ThoughtCard from './components/ThoughtCard';
import FinalLetter from './components/FinalLetter';
import MusicToggle from './components/MusicToggle';

type Stage = 'intro' | 'quiz' | 'thought' | 'final';

export default function App() {
  const [stage, setStage] = useState<Stage>('intro');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');

  const question = content.questions[questionIndex];
  const answerQuestion = (answer: string) => { setSelectedAnswer(answer); setStage('thought'); };
  const next = () => {
    if (questionIndex === content.questions.length - 1) setStage('final');
    else { setQuestionIndex((current) => current + 1); setStage('quiz'); }
  };
  const replay = () => { setQuestionIndex(0); setSelectedAnswer(''); setStage('intro'); };

  return <div className="romantic-bg relative min-h-[100svh] overflow-hidden">
    <FloatingHearts />
    {stage !== 'intro' && <MusicToggle />}
    <AnimatePresence mode="wait">
      {stage === 'intro' && <Intro key="intro" onBegin={() => setStage('quiz')} />}
      {stage === 'quiz' && <motion.main key={`quiz-${questionIndex}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-xl flex-col justify-center px-5 py-20">
        <div className="mb-7"><ProgressBar current={questionIndex + 1} total={content.questions.length} /></div>
        <QuestionCard question={question} number={questionIndex} onAnswer={answerQuestion} />
      </motion.main>}
      {stage === 'thought' && <motion.main key={`thought-${questionIndex}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-xl flex-col justify-center px-5 py-20">
        <div className="mb-7"><ProgressBar current={questionIndex + 1} total={content.questions.length} /></div>
        <ThoughtCard thought={question.thought} answer={selectedAnswer} onNext={next} isLast={questionIndex === content.questions.length - 1} />
      </motion.main>}
      {stage === 'final' && <FinalLetter key="final" onReplay={replay} />}
    </AnimatePresence>
    <footer className="pointer-events-none fixed bottom-3 left-0 z-10 w-full text-center text-[10px] tracking-widest text-wine/40">{content.myName} ♡ {content.herName}</footer>
  </div>;
}
