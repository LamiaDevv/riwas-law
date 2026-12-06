import { useEffect, useState } from 'react';
import { finishIntro, isIntroPending } from '@/lib/intro';

export default function IntroCurtain() {
  const [show] = useState(() => isIntroPending());
  const [lift, setLift] = useState(false);
  const [gone, setGone] = useState(!show);

  useEffect(() => {
    if (!show) return;
    const t1 = setTimeout(() => setLift(true), 1500);
    const t2 = setTimeout(() => {
      setGone(true);
      finishIntro();
    }, 2700);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [show]);

  if (gone) return null;

  return (
    <div className={`intro-curtain ${lift ? 'intro-curtain--lift' : ''}`} aria-hidden="true">
      <div className="intro-mark text-center">
        <p className="heading-font text-3xl tracking-[0.3em] text-champagne md:text-5xl">رِوَاس</p>
        <div className="mx-auto mt-6 h-px w-24 bg-champagne/50" />
      </div>
    </div>
  );
}
