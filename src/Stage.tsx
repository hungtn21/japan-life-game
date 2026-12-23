import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { Place } from './schema';
import { View, type Overlay } from './three/view';
import { spotInfo, wideOf } from './three/world';
import { PLACE_X } from './world';

export type StageProps = {
  /** Tên bối cảnh; đổi tên là chuyển cảnh. */
  bg: string;
  place: Place;
  at: string | number;
  /** Người chơi tự điều khiển. */
  free?: boolean;
  /** Đang mở kệ hoặc đọc biển: đứng yên tại chỗ, không nhận điều khiển. */
  paused?: boolean;
  /** Các vật bấm được lúc này. */
  spots?: string[];
  onSpot?: (s: string) => void;
  basket?: string[];
  /** Tên người đang nói. */
  speaking?: string;
  queue?: boolean; goods?: boolean; paying?: boolean; stub?: boolean;
  prop?: 'hot' | 'cold' | 'other';
};

const EDGE = [430, 1880] as const;
export const posX = (p: StageProps) => (typeof p.at === 'number' ? p.at : PLACE_X[p.at]);
/** Ở conbini, trước khi trả tiền chỉ đi tới vạch chờ; sau đó đi được từ quầy ra cửa. */
export function bound(p: StageProps, x: number) {
  if (p.place.theme !== 'konbini') return Math.max(110, Math.min(wideOf(p.place) * 100 - 110, x));
  return Math.max(EDGE[0], Math.min(p.at === 'counter' ? PLACE_X.counter : EDGE[1], x));
}

export function Stage(p: StageProps) {
  const canvas = useRef<HTMLCanvasElement>(null), layer = useRef<HTMLDivElement>(null), bubble = useRef<HTMLDivElement>(null);
  const view = useRef<View>(undefined);
  const live = useRef(p);
  live.current = p;
  const [near, setNear] = useState<string>();
  /** Vật đang nằm ngoài khung hình: 'trái|phải', mỗi bên là danh sách id. */
  const [off, setOff] = useState('|');
  /** Máy không có WebGL: vẫn chơi được bằng danh sách nút. */
  const [flat, setFlat] = useState(false);
  const info = useMemo(() => spotInfo(p.place), [p.place]);
  const spots = (p.spots ?? []).filter(s => info[s]);
  const basket = p.basket ?? [];

  useLayoutEffect(() => {
    const overlay: Overlay = { tags: () => layer.current!.querySelectorAll<HTMLElement>('[data-spot]'), bubble: () => bubble.current!, onNear: setNear, onOff: setOff };
    try {
      view.current = new View(canvas.current!, () => live.current, overlay);
    } catch (e) {
      console.warn('Không mở được cảnh 3D', e);
      setFlat(true);
    }
    return () => { view.current?.dispose(); view.current = undefined; };
  }, []);
  useLayoutEffect(() => {
    view.current?.setWorld({ basket, queue: !!p.queue, goods: !!p.goods, paying: !!p.paying, stub: !!p.stub, prop: p.prop });
  }, [p.place, p.prop, p.queue, p.goods, p.paying, p.stub, basket.join()]);
  // Đổi cảnh: có kịch bản thì tự đi tới chỗ đứng, còn đi tự do thì đứng yên tại chỗ.
  useLayoutEffect(() => view.current?.enter(), [p.bg, p.at, p.free]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const q = live.current;
      if (!q.free || q.paused || e.ctrlKey || e.metaKey || e.altKey || (e.target instanceof HTMLElement && e.target.closest('input, textarea'))) return;
      if (view.current?.press(e.key, e.repeat)) e.preventDefault();
    };
    const up = (e: KeyboardEvent) => view.current?.release(e.key);
    const blur = () => view.current?.release();
    addEventListener('keydown', down); addEventListener('keyup', up); addEventListener('blur', blur);
    return () => { removeEventListener('keydown', down); removeEventListener('keyup', up); removeEventListener('blur', blur); };
  }, []);

  const go = (s: string) => (view.current ? view.current.go(s) : p.onSpot?.(s));
  return (<>
    <canvas ref={canvas} className="stage" aria-hidden />
    <div ref={layer} className="tags">
      {!flat && spots.map(s => <button key={s} data-spot={s} className={near === s ? 'near' : ''} onClick={() => go(s)}>{info[s].label}</button>)}
      <div ref={bubble} className="bubble" aria-hidden><i /><i /><i /><i /></div>
    </div>
    {(flat ? ['', spots.join()] : off.split('|')).map((side, i) => (
      <div key={i} className={`edge ${i ? 'to-right' : 'to-left'}`}>
        {side.split(',').filter(x => spots.includes(x)).map(x => <button key={x} data-edge={x} onClick={() => go(x)}>{info[x].label}</button>)}
      </div>
    ))}
  </>);
}
