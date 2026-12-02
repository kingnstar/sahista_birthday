import { content } from '../data/content';

type Props = { current: number; total: number };

export default function ProgressBar({ current, total }: Props) {
  const percent = Math.round((current / total) * 100);
  return <div className="w-full" aria-label={`${content.questionLabel} ${current} of ${total}`}>
    <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-[.18em] text-wine/65">
      <span>{content.questionLabel} {current} / {total}</span><span>{percent}%</span>
    </div>
    <div className="h-1.5 overflow-hidden rounded-full bg-rose/15" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={current}>
      <div className="h-full rounded-full bg-gradient-to-r from-rose to-gold transition-all duration-500" style={{ width: `${percent}%` }} />
    </div>
  </div>;
}
