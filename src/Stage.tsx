import { useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent as RKey, type PointerEvent } from 'react';
import type { Place } from './schema';
import { geometry, Scenery } from './scenery';
import { CounterTop, Defs, Home, HomeTable, LANE, LOOKS, Person, PLACE_CAM, PLACE_X, StoreBack, Street, WORLD } from './world';

type Props = {
  /** Tên bối cảnh; đổi tên là chuyển cảnh. */
  bg: string;
  /** Bỏ trống: màn hình chính ngoài phố. */
  place?: Place;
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

const SPEED = 560, REACH = 95, EDGE = [430, 1880] as const, TOP = 62;

const wide = (p: Props) => (!p.place || ['konbini', 'supper'].includes(p.place.theme) ? WORLD : p.place.width);
const posX = (p: Props) => (!p.place ? 1130 : typeof p.at === 'number' ? p.at : PLACE_X[p.at]);

/** Ở conbini, trước khi trả tiền chỉ đi tới vạch chờ; sau đó đi được từ quầy ra cửa. */
function bound(p: Props, x: number) {
  if (p.place?.theme !== 'konbini') return Math.max(110, Math.min(wide(p) - 110, x));
  return Math.max(EDGE[0], Math.min(p.at === 'counter' ? PLACE_X.counter : EDGE[1], x));
}

export function Stage(p: Props) {
  const svg = useRef<SVGSVGElement>(null), cam = useRef<SVGGElement>(null), me = useRef<SVGGElement>(null);
  const legL = useRef<SVGGElement>(null), legR = useRef<SVGGElement>(null);
  const live = useRef(p);
  live.current = p;
  const m = useRef({ x: posX(p), to: posX(p), dir: 1, cam: 0, s: 0, keys: 0, then: undefined as string | undefined, bg: '' });
  const [near, setNear] = useState<string>();
  /** Vật đang nằm ngoài khung hình: 'trái|phải', mỗi bên là danh sách id. */
  const [off, setOff] = useState('|');
  const geo = useMemo(() => (p.place ? geometry(p.place) : {}), [p.place]);
  const liveGeo = useRef(geo);
  liveGeo.current = geo;
  const spots = (p.spots ?? []).filter(s => geo[s]);
  const theme = p.place?.theme;

  // Đổi cảnh: có kịch bản thì tự đi tới chỗ đứng, còn đi tự do thì đứng yên tại chỗ.
  useLayoutEffect(() => {
    const st = m.current;
    st.then = undefined;
    if (st.bg !== p.bg) { st.x = st.to = posX(p); st.s = 0; st.dir = 1; st.bg = p.bg; }
    else if (!p.free) st.to = posX(p);
    else st.to = st.x;
    st.keys = 0;
  }, [p.bg, p.at, p.free]);

  useEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0, last = performance.now(), nearNow: string | undefined, offNow = '|';
    const loop = (t: number) => {
      const st = m.current, q = live.current;
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      if (q.free && !q.paused && st.keys) { st.then = undefined; st.to = bound(q, st.x + st.keys * 60); }
      const d = st.to - st.x, step = Math.sign(d) * Math.min(Math.abs(d), SPEED * dt);
      st.x += step;
      const moving = Math.abs(step) > 0.01;
      if (moving) st.dir = Math.sign(step);
      if (!moving && st.then) { const s = st.then; st.then = undefined; q.onSpot?.(s); }
      if (!moving && !q.free) st.dir = 1;

      const w = innerWidth, h = innerHeight, tall = h > w;
      const want = Math.max(w / wide(q), (h * (!q.place ? 0.62 : q.free && !q.paused ? (tall ? 0.62 : 0.8) : tall ? 0.48 : 0.56)) / 690);
      const focus = !q.place ? 1400 : q.free || st.then ? st.x : typeof q.at === 'number' ? q.at + 105 : PLACE_CAM[q.at];
      const k = st.s === 0 || still ? 1 : 1 - Math.exp(-dt * 4);
      if (st.s === 0) st.cam = focus;
      st.s += (want - st.s) * k;
      st.cam += (focus - st.cam) * k;
      const s = st.s;
      const tx = Math.min(0, Math.max(w - wide(q) * s, w / 2 - st.cam * s));
      // màn hình dọc: đẩy cảnh xuống để thanh thông tin không che nhãn
      cam.current?.setAttribute('transform', `translate(${tx.toFixed(2)} ${tall ? TOP : 0}) scale(${s.toFixed(4)})`);
      const bob = moving ? Math.abs(Math.sin(t / 95)) * 5 : 0;
      me.current?.setAttribute('transform', `translate(${st.x.toFixed(1)} ${LANE - bob}) scale(${st.dir} 1)`);
      const a = moving ? Math.sin(t / 95) * 26 : 0;
      legL.current?.setAttribute('transform', `rotate(${a} -16 -104)`);
      legR.current?.setAttribute('transform', `rotate(${-a} 17 -104)`);

      const n = q.free ? (q.spots ?? []).filter(x => liveGeo.current[x] && Math.abs(liveGeo.current[x].stand - st.x) < REACH)
        .sort((x, y) => Math.abs(liveGeo.current[x].stand - st.x) - Math.abs(liveGeo.current[y].stand - st.x))[0] : undefined;
      const out = (left: boolean) => (q.paused ? [] : q.spots ?? []).filter(x => {
        const at = liveGeo.current[x] && liveGeo.current[x].tag[0] * s + tx;
        return at !== undefined && (left ? at < 24 : at > w - 24);
      }).join();
      const o = `${out(true)}|${out(false)}`;
      if (o !== offNow) { offNow = o; setOff(o); }
      if (n !== nearNow) { nearNow = n; setNear(n); }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const down = (e: KeyboardEvent) => {
      const q = live.current;
      if (!q.free || q.paused || e.ctrlKey || e.metaKey || e.altKey) return;
      if (['ArrowLeft', 'a', 'A'].includes(e.key)) m.current.keys = -1;
      else if (['ArrowRight', 'd', 'D'].includes(e.key)) m.current.keys = 1;
      else if (['e', 'E'].includes(e.key) && nearNow && !e.repeat) { m.current.keys = 0; m.current.to = m.current.x; q.onSpot?.(nearNow); }
      else return;
      e.preventDefault();
    };
    const up = (e: KeyboardEvent) => {
      if (['ArrowLeft', 'ArrowRight', 'a', 'A', 'd', 'D'].includes(e.key) && m.current.keys) { m.current.keys = 0; m.current.to = m.current.x; }
    };
    const blur = () => { m.current.keys = 0; };
    addEventListener('keydown', down); addEventListener('keyup', up); addEventListener('blur', blur);
    return () => { cancelAnimationFrame(raf); removeEventListener('keydown', down); removeEventListener('keyup', up); removeEventListener('blur', blur); };
  }, []);

  const go = (s: string) => { m.current.keys = 0; m.current.to = geo[s].stand; m.current.then = s; };
  const ground = (e: PointerEvent) => {
    if (!p.free || p.paused) return;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(cam.current!.getScreenCTM()!.inverse());
    m.current.then = undefined;
    m.current.to = bound(p, pt.x);
  };
  const key = (s: string) => (e: RKey) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(s); } };
  const basket = p.basket ?? [];

  return (<>
    <svg ref={svg} className="stage" onPointerDown={ground}>
      <Defs />
      <g ref={cam}>
        {!p.place && <Street />}
        {theme === 'supper' && <Home />}
        {p.place && !['supper', 'konbini'].includes(p.place.theme) && <Scenery place={p.place} speaking={p.speaking} />}
        {theme === 'konbini' && <>
          <StoreBack basket={basket} speaking={!p.speaking ? undefined : p.speaking === '店員' ? 'clerk' : 'other'} queue={!!p.queue} paying={!!p.paying} goods={!!p.goods} />
          <CounterTop basket={basket} goods={!!p.goods} paying={!!p.paying} stub={!!p.stub} />
        </>}
        {spots.map(s => {
          const { box: [x, y, w, h], tag: [tx, ty], label } = geo[s];
          const tw = label.length * 12.5 + 44;
          return (
            <g key={s} role="button" tabIndex={0} aria-label={label} data-spot={s} className={`spot${near === s ? ' near' : ''}`}
              onPointerDown={e => { e.stopPropagation(); go(s); }} onKeyDown={key(s)}>
              <rect className="hit" x={x} y={y} width={w} height={h} rx="12" />
              <g className="tag"><rect x={tx - tw / 2} y={ty - 24} width={tw} height="38" rx="19" /><text x={tx} y={ty + 2} textAnchor="middle" fontSize="21">{label}</text></g>
            </g>
          );
        })}
        <g ref={me} pointerEvents="none"><Person look={LOOKS.player} basket={theme === 'konbini' && basket.length > 0 && !p.goods} legL={legL} legR={legR} /></g>
        {theme === 'supper' && <HomeTable prop={p.prop} />}
      </g>
    </svg>
    {off.split('|').map((side, i) => (
      <div key={i} className={`edge ${i ? 'to-right' : 'to-left'}`}>
        {side.split(',').filter(x => spots.includes(x)).map(x => <button key={x} data-edge={x} onClick={() => go(x)}>{geo[x].label}</button>)}
      </div>
    ))}
  </>);
}
