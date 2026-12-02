import { useMemo } from 'react';

/** Decorative particles; hidden from assistive technology. */
export default function FloatingHearts() {
  const hearts = useMemo(() => Array.from({ length: 17 }, (_, index) => ({
    id: index,
    left: `${(index * 37 + 9) % 100}%`,
    delay: `${(index % 7) * -1.8}s`,
    duration: `${13 + (index % 6) * 2}s`,
    size: `${12 + (index % 4) * 6}px`
  })), []);

  return <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
    {hearts.map((heart) => <span key={heart.id} className="heart" style={{ left: heart.left, animationDelay: heart.delay, animationDuration: heart.duration, fontSize: heart.size }}>♥</span>)}
  </div>;
}
