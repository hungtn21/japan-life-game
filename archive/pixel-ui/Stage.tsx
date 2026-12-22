import { useEffect, useRef } from 'react';
import { draw, H, W, X, type At, type Bg } from './art';

type Props = { bg: Bg; at: At; speaker?: 'clerk' | 'other'; goods?: boolean; queue?: boolean; prop?: 'hot' | 'cold'; label: string };

export function Stage(p: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const props = useRef(p);
  props.current = p;

  useEffect(() => {
    const ctx = ref.current!.getContext('2d')!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0, last = 0, x = X[props.current.at], bg = props.current.bg;
    const loop = (t: number) => {
      const q = props.current;
      const dt = Math.min(50, t - last);
      last = t;
      const target = X[q.at];
      if (bg !== q.bg || still) { bg = q.bg; x = target; }
      const d = target - x;
      const move = Math.sign(d) * Math.min(Math.abs(d), dt * 0.09);
      x += move;
      draw(ctx, { bg, x, walking: move !== 0, t: still ? 0 : t, speaker: q.speaker, goods: !!q.goods, queue: !!q.queue, prop: q.prop });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return <canvas ref={ref} width={W} height={H} className="stage" role="img" aria-label={p.label} />;
}
