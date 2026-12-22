import type { ReactNode } from 'react';
import type { Place } from './schema';
import { Bubble, CityNight, each, LANE, LOOKS, PACK, Person, R, SPOT, T, type SpotGeo } from './world';

type Prop = Place['props'][number];
/** Bề rộng, chiều cao, y của chân vật. */
const SIZE: Record<Prop['p'], [number, number, number]> = {
  gate: [330, 150, 572], machine: [140, 270, 505], train: [980, 330, 505], board: [300, 64, 190], poster: [130, 150, 380], counter: [380, 170, 572], shelf: [300, 340, 505],
  table: [240, 100, 572], door: [160, 320, 502], window: [280, 210, 360], seats: [280, 120, 520], plant: [90, 170, 512], clock: [80, 80, 220], bed: [300, 120, 540],
  desk: [240, 170, 540], mirror: [170, 270, 500], sofa: [270, 130, 520], tree: [170, 330, 510], house: [420, 390, 505], vending: [140, 260, 505], bin: [120, 140, 545], boxes: [150, 200, 512],
  locker: [240, 260, 505], koban: [360, 340, 505], phone: [90, 90, 400], stairs: [240, 300, 505], elevator: [170, 310, 505], building: [420, 400, 505], river: [900, 60, 600], water: [110, 230, 505], lamp: [80, 380, 540],
};
const wOf = (p: Prop) => p.w ?? SIZE[p.p][0];
const FRONT: Prop['p'][] = ['counter', 'gate', 'table', 'desk'];

export function geometry(place: Place): Record<string, SpotGeo> {
  if (place.theme === 'konbini') return SPOT;
  const g: Record<string, SpotGeo> = {};
  for (const p of place.props) if (p.id) {
    const [, h, base] = SIZE[p.p], w = wOf(p);
    g[p.id] = { stand: p.stand ?? p.x, label: p.label!, box: [p.x - w / 2, base - h, w, h], tag: [p.x, Math.max(92, base - h - 14)] };
  }
  for (const n of place.npcs) if (n.id) g[n.id] = { stand: n.x + (n.right ? 135 : -135), label: n.label!, box: [n.x - 65, n.behind ? 215 : 280, 130, n.behind ? 190 : 340], tag: [n.x, n.behind ? 196 : 262] };
  return g;
}

/** Chữ nhiều dòng, tự thu nhỏ cho vừa khung. */
function Fit({ x, y, w, t, f, max = 28 }: { x: number; y: number; w: number; t: string; f: string; max?: number }) {
  const lines = t.split('\n');
  const len = (s: string) => [...s].reduce((n, c) => n + (c.charCodeAt(0) < 256 ? 0.58 : 1), 0);
  const s = Math.min(max, (w - 14) / Math.max(...lines.map(len)));
  return <>{lines.map((l, i) => <T key={i} x={x} y={y + s * 0.36 + (i - (lines.length - 1) / 2) * s * 1.3} s={s} f={f}>{l}</T>)}</>;
}

function Draw({ p }: { p: Prop }) {
  const [, h, base] = SIZE[p.p], w = wOf(p), x = p.x, l = x - w / 2, y = base - h, c = p.c ?? '#1c8c78', t = p.t;
  switch (p.p) {
    case 'gate': return <>{[0, 1, 2, 3].map(i => <g key={i}><R x={l + i * (w - 44) / 3} y={y + 40} w={44} h={110} r={9} f="#dfe5ee" /><R x={l + i * (w - 44) / 3} y={y + 40} w={44} h={14} r={7} f="#36456f" /><R x={l + 9 + i * (w - 44) / 3} y={y + 62} w={26} h={16} r={4} f="#5aa7e0" /></g>)}{[0, 1, 2].map(i => <R key={i} x={l + 46 + i * (w - 44) / 3} y={y + 72} w={(w - 44) / 3 - 48} h={42} r={6} f={i === 1 ? '#e8643c' : '#8fd3e0'} o={0.75} />)}</>;
    case 'machine': return <><R x={l} y={y} w={w} h={h} r={10} f="#dfe5ee" /><R x={l} y={y} w={w} h={46} r={10} f={c} /><Fit x={x} y={y + 23} w={w} t={t ?? ''} f="#fff" max={24} /><R x={l + 14} y={y + 62} w={w - 28} h={84} r={5} f="#2a2540" />{each(6, i => <R x={l + 21 + (i % 3) * (w - 42) / 3} y={y + 70 + Math.floor(i / 3) * 36} w={(w - 42) / 3 - 5} h={29} r={4} f={PACK[i]} />)}<R x={l + 20} y={y + 164} w={46} h={9} r={3} f="#2a2540" /><R x={l + w - 60} y={y + 160} w={38} h={22} r={4} f="#8fa0b8" /><R x={l + 26} y={y + 204} w={w - 52} h={28} r={5} f="#8fa0b8" /></>;
    case 'train': return <><R x={l} y={y} w={w} h={h - 24} r={26} f="#e9edf3" /><R x={l} y={y + 196} w={w} h={26} f={c} /><R x={l + 30} y={y + h - 26} w={w - 60} h={20} f="#33364f" />{each(Math.floor(w / 330), i => <><R x={l + 34 + i * 326} y={y + 66} w={118} h={h - 98} r={6} f="#c8d0dc" /><R x={l + 41 + i * 326} y={y + 80} w={49} h={104} r={5} f="#8fd3e0" /><R x={l + 96 + i * 326} y={y + 80} w={49} h={104} r={5} f="#8fd3e0" /><R x={l + 172 + i * 326} y={y + 80} w={166} h={98} r={8} f="#a9deea" /></>)}<R x={x - 130} y={y + 14} w={260} h={40} r={6} f="#1d1d2e" /><Fit x={x} y={y + 34} w={250} t={t ?? ''} f="#ffb347" max={27} /></>;
    case 'board': return <><R x={l + 30} y={-60} w={6} h={190} f="#6b7390" /><R x={l + w - 36} y={-60} w={6} h={190} f="#6b7390" /><R x={l} y={y} w={w} h={h} r={8} f={c} /><Fit x={x} y={y + h / 2} w={w} t={t ?? ''} f="#fff" max={30} /></>;
    case 'poster': return <><R x={l} y={y} w={w} h={h} r={4} f="#fffdf5" /><R x={l} y={y} w={w} h={12} f={c} /><Fit x={x} y={y + h / 2 + 5} w={w} t={t ?? ''} f="#2a2540" max={20} /></>;
    case 'counter': return <><R x={l} y={y + 2} w={w} h={20} r={6} f="#fff3dc" /><R x={l + 8} y={y + 22} w={w - 16} h={148} f="url(#wood)" />{each(Math.floor(w / 80), i => <R x={l + 80 + i * 80} y={y + 34} w={3} h={136} f="#8a4f2b" o={0.28} />)}{t && <><R x={x - Math.min(110, w / 2 - 14)} y={y + 52} w={Math.min(220, w - 28)} h={48} r={8} f={c} /><Fit x={x} y={y + 76} w={Math.min(210, w - 30)} t={t} f="#fff" max={27} /></>}</>;
    case 'shelf': return <><R x={l} y={y} w={w} h={h} r={10} f="#5d7f8c" /><R x={l} y={y} w={w} h={46} r={10} f={c} /><Fit x={x} y={y + 23} w={w} t={t ?? ''} f="#fff" /><R x={l + 12} y={y + 54} w={w - 24} h={h - 66} r={4} f="url(#glass)" />{each(3, r => <>{each(Math.floor((w - 24) / 46), i => (i * 3 + r) % 7 ? <R x={l + 18 + i * 46} y={y + 74 + r * 92 + (i % 2) * 10} w={36} h={60 - (i % 2) * 10} r={4} f={PACK[(i * 2 + r) % 6]} /> : null)}<R x={l + 12} y={y + 134 + r * 92} w={w - 24} h={10} f="#9db7bd" /></>)}</>;
    case 'table': return <><R x={l + 22} y={y + 26} w={16} h={h - 24} r={5} f="#7a4426" /><R x={l + w - 38} y={y + 26} w={16} h={h - 24} r={5} f="#7a4426" /><R x={l} y={y + 8} w={w} h={24} r={9} f="#c98149" />{t && <Fit x={x} y={y - 8} w={w} t={t} f="#6b4a35" max={22} />}</>;
    case 'door': return <><R x={l} y={y} w={w} h={h} r={6} f="#a9805f" /><R x={l + 10} y={y + 10} w={w - 20} h={h - 10} r={4} f={p.c ?? '#d9b593'} /><circle cx={l + w - 28} cy={y + 176} r={8} fill="#6b4a35" />{t && <><R x={l + 20} y={y + 34} w={w - 40} h={56} r={6} f="#fffdf5" /><Fit x={x} y={y + 62} w={w - 44} t={t} f="#2a2540" max={24} /></>}</>;
    case 'window': return <><R x={l} y={y} w={w} h={h} r={7} f="#fff" />{t === 'night' ? <CityNight x={l + 10} y={y + 10} w={w - 20} h={h - 20} /> : <><R x={l + 10} y={y + 10} w={w - 20} h={h - 20} f="#a8dcf0" /><ellipse cx={x - w / 5} cy={y + 66} rx={42} ry={15} fill="#fff" /><ellipse cx={x + w / 6} cy={y + 94} rx={50} ry={16} fill="#fff" /><path d={`M${l + 10} ${y + h - 10} v-40 q${w / 5} -40 ${w / 2.4} -8 q${w / 5} -30 ${w - 20 - w / 2.4} 0 v48z`} fill="#83b98a" /></>}<R x={x - 4} y={y} w={8} h={h} f="#fff" /></>;
    case 'seats': return <>{each(Math.floor(w / 92), i => <><R x={l + i * 94} y={y} w={82} h={64} r={12} f={c} /><R x={l + i * 94} y={y + 58} w={82} h={22} r={9} f={c} /><R x={l + i * 94} y={y + 58} w={82} h={22} r={9} f="#1b1836" o={0.18} /></>)}<R x={l + 6} y={y + 80} w={w - 20} h={8} f="#6b7390" /><R x={l + 24} y={y + 86} w={9} h={34} f="#6b7390" /><R x={l + w - 46} y={y + 86} w={9} h={34} f="#6b7390" /></>;
    case 'plant': return <><path d={`M${x} ${y + 116} q-66 -40 -44 -92 q38 18 44 66 q-4 -72 12 -92 q30 40 -2 100 q12 -52 42 -58 q8 56 -46 78z`} fill="#4f9a68" /><path d={`M${x - 32} ${y + 110} h64 l-9 60 h-46z`} fill="#e8a06a" /></>;
    case 'clock': return <><circle cx={x} cy={y + 40} r={39} fill="#36456f" /><circle cx={x} cy={y + 40} r={33} fill="#fffdf5" /><path d={`M${x} ${y + 17} V${y + 40} L${x + 15} ${y + 50}`} stroke="#2a2540" strokeWidth="5" strokeLinecap="round" fill="none" /></>;
    case 'bed': return <><R x={l} y={y + 46} w={w} h={34} r={12} f="#fff" /><R x={l + 8} y={y + 26} w={72} h={30} r={13} f="#d9eef0" /><R x={l + 92} y={y + 38} w={w - 92} h={36} r={12} f={c} o={0.55} /><R x={l + 16} y={y + 80} w={11} h={40} f="#8fa0b8" /><R x={l + w - 28} y={y + 80} w={11} h={40} f="#8fa0b8" /></>;
    case 'desk': return <><R x={l + w - 116} y={y} w={92} h={64} r={7} f="#36456f" /><R x={l + w - 108} y={y + 8} w={76} h={46} r={3} f="#8fd3e0" /><R x={l + w - 76} y={y + 62} w={12} h={14} f="#36456f" /><R x={l + 20} y={y + 58} w={58} h={18} r={3} f="#fff" /><R x={l} y={y + 74} w={w} h={18} r={6} f="#d9a06d" /><R x={l + 14} y={y + 92} w={w - 28} h={78} r={4} f="#b9804f" />{t && <Fit x={x} y={y + 130} w={w - 40} t={t} f="#fff" max={24} />}</>;
    case 'mirror': return <><R x={l} y={y} w={w} h={170} r={85} f="#d9a06d" /><R x={l + 9} y={y + 9} w={w - 18} h={152} r={76} f="#dff1f5" /><path d={`M${x - 40} ${y + 120} L${x + 10} ${y + 40} h20 L${x - 20} ${y + 120}z`} fill="#fff" opacity=".6" /><R x={l - 10} y={y + 182} w={w + 20} h={14} r={5} f="#b9804f" />{each(4, i => <R x={l + 14 + i * 36} y={y + 152} w={18} h={30} r={5} f={PACK[i]} />)}</>;
    case 'sofa': return <><R x={l} y={y} w={w} h={82} r={26} f={c} /><R x={l - 8} y={y + 40} w={46} h={74} r={18} f={c} /><R x={l + w - 38} y={y + 40} w={46} h={74} r={18} f={c} /><R x={l + 30} y={y + 58} w={w - 60} h={52} r={14} f={c} /><R x={l + 30} y={y + 58} w={w - 60} h={52} r={14} f="#fff" o={0.16} /></>;
    case 'tree': return <><R x={x - 11} y={y + 180} w={22} h={150} r={8} f="#8a5f43" /><circle cx={x} cy={y + 96} r={84} fill="#5da673" /><circle cx={x - 46} cy={y + 146} r={54} fill="#5da673" /><circle cx={x + 48} cy={y + 142} r={56} fill="#4f9a68" /><circle cx={x - 22} cy={y + 76} r={28} fill="#79bd89" /></>;
    case 'house': return <><R x={l} y={y + 30} w={w} h={h - 30} f="#f3e3cb" /><R x={l - 14} y={y} w={w + 28} h={38} r={6} f={c} />{each(2, r => each(Math.floor(w / 130), i => <><R x={l + 26 + i * 130} y={y + 62 + r * 168} w={62} h={r ? 160 : 74} r={4} f={r ? '#a9805f' : '#a8dcf0'} /><R x={l + 22 + i * 130} y={y + 146} w={70} h={10} f="#c9b79c" /></>))}<R x={l} y={y + 198} w={w} h={12} f="#c9b79c" />{t && <><R x={x - 90} y={y + 162} w={180} h={32} r={6} f="#fffdf5" /><Fit x={x} y={y + 178} w={176} t={t} f="#2a2540" max={21} /></>}</>;
    case 'vending': return <><R x={l} y={y} w={w} h={h} r={9} f={p.c ?? '#d64545'} /><R x={l + 12} y={y + 16} w={w - 24} h={124} r={5} f="#e8f7ff" />{each(12, i => <R x={l + 20 + (i % 4) * 27} y={y + 24 + Math.floor(i / 4) * 39} w={19} h={31} r={4} f={PACK[(i * 5) % 6]} />)}<R x={l + 30} y={y + 192} w={w - 60} h={40} r={5} f="#2a2540" /></>;
    case 'bin': return <><R x={l + 6} y={y + 26} w={w - 12} h={h - 26} r={9} f={c} /><R x={l} y={y + 10} w={w} h={22} r={8} f={c} /><R x={l} y={y + 10} w={w} h={22} r={8} f="#1b1836" o={0.2} /><R x={l + 14} y={y + 52} w={w - 28} h={62} r={6} f="#fffdf5" /><Fit x={x} y={y + 83} w={w - 30} t={t ?? ''} f="#2a2540" max={22} /></>;
    case 'boxes': return <><R x={l} y={y + 92} w={w} h={108} r={4} f="#c8935d" /><R x={x - 13} y={y + 92} w={26} h={108} f="#e2bb86" /><R x={l + 20} y={y} w={w - 46} h={92} r={4} f="#d6a46d" /><R x={x - 16} y={y} w={22} h={92} f="#ecca98" />{t && <Fit x={l + 36} y={y + 160} w={66} t={t} f="#7a4d2b" max={18} />}</>;
    case 'locker': return <><R x={l} y={y} w={w} h={h} r={8} f="#8fa0b8" />{each(9, i => <><R x={l + 10 + (i % 3) * (w - 14) / 3} y={y + 46 + Math.floor(i / 3) * 70} w={(w - 14) / 3 - 7} h={63} r={4} f="#dfe5ee" /><circle cx={l + (w - 14) / 3 - 8 + (i % 3) * (w - 14) / 3} cy={y + 78 + Math.floor(i / 3) * 70} r={5} fill="#36456f" /></>)}<Fit x={x} y={y + 23} w={w} t={t ?? ''} f="#fff" max={24} /></>;
    case 'koban': return <><R x={l} y={y + 50} w={w} h={h - 50} f="#eef1f6" /><R x={l - 14} y={y + 20} w={w + 28} h={56} r={6} f="#36456f" /><T x={x} y={y + 60} s={36} f="#fff">交番 KOBAN</T><circle cx={x} cy={y + 8} r={18} fill="#e23b3b" /><circle cx={x} cy={y + 8} r={40} fill="#e23b3b" opacity=".2" /><R x={x - 66} y={y + 120} w={132} h={h - 120} f="#8fd3e0" /><R x={x - 3} y={y + 120} w={6} h={h - 120} f="#8fa0b8" /><R x={l + 22} y={y + 130} w={70} h={90} r={4} f="#a8dcf0" /><R x={l + w - 92} y={y + 130} w={70} h={90} r={4} f="#fffdf5" /></>;
    case 'phone': return <><R x={l} y={y + 34} w={w} h={56} r={10} f="#36456f" /><R x={l + 34} y={y + 46} w={44} h={32} r={4} f="#8fd3e0" /><path d={`M${l - 4} ${y + 30} q${w / 2 + 4} -44 ${w + 8} 0 l-14 12 q-${w / 2 - 10} -22 -${w - 20} 0z`} fill="#4b5c8d" /></>;
    case 'stairs': return <><R x={l} y={y} w={w} h={h} r={4} f="#8a90a8" />{each(7, i => <R x={l + 12 + i * 14} y={y + h - 36 - i * 36} w={w - 24 - i * 14} h={36} f={i % 2 ? '#c4cad8' : '#dfe5ee'} />)}<R x={x - 50} y={y - 4} w={100} h={38} r={7} f="#36456f" /><Fit x={x} y={y + 15} w={96} t={t ?? '階段'} f="#fff" max={24} /></>;
    case 'elevator': return <><R x={l} y={y} w={w} h={h} r={5} f="#8a90a8" /><R x={l + 14} y={y + 54} w={w / 2 - 16} h={h - 54} f="#cfd6e2" /><R x={x + 2} y={y + 54} w={w / 2 - 16} h={h - 54} f="#cfd6e2" /><Fit x={x} y={y + 27} w={w - 10} t={t ?? 'エレベーター'} f="#fff" max={24} /></>;
    case 'building': return <><R x={l} y={y} w={w} h={h} r={5} f={c} />{each(2, r => each(Math.floor(w / 76), i => <R x={l + 20 + i * 76} y={y + 84 + r * 78} w={50} h={54} r={4} f="#d9f0f8" o={0.9} />))}<R x={x - 60} y={y + 260} w={120} h={h - 260} r={4} f="#d9f0f8" /><R x={x - 3} y={y + 260} w={6} h={h - 260} f="#8fa0b8" /><R x={l + 18} y={y + 16} w={w - 36} h={52} r={7} f="#fffdf5" /><Fit x={x} y={y + 42} w={w - 44} t={t ?? ''} f="#2a2540" max={34} /></>;
    case 'river': return <><R x={l} y={510} w={w} h={62} f="#6fc0dd" />{each(Math.floor(w / 110), i => <R x={l + 20 + i * 110} y={526 + (i % 2) * 20} w={52} h={5} r={2} f="#fff" o={0.7} />)}{each(Math.floor(w / 60), i => <R x={l + i * 60} y={470} w={8} h={42} f="#f4f6fa" />)}<R x={l} y={468} w={w} h={9} r={4} f="#f4f6fa" /></>;
    case 'water': return <><R x={l} y={y + 60} w={w} h={h - 60} r={9} f="#dfe5ee" /><path d={`M${x - 34} ${y + 62} v-50 q0 -14 14 -14 h40 q14 0 14 14 v50z`} fill="#8fd3e0" /><R x={x - 30} y={y + 84} w={60} h={56} r={5} f="#36456f" /><R x={x - 8} y={y + 92} w={16} h={18} r={3} f="#fff" /><Fit x={x} y={y + 164} w={w - 6} t={t ?? 'お水'} f="#36456f" max={22} /></>;
    case 'lamp': return <><R x={x - 4} y={y + 30} w={9} h={h - 30} f="#56607f" /><R x={x - 34} y={y + 14} w={70} h={18} r={9} f="#56607f" /><R x={x - 26} y={y + 28} w={54} h={9} r={4} f="#fff1c9" /></>;
  }
}

/** Màu tường, sàn, dải trang trí; out: ngoài trời. */
const THEME: Partial<Record<Place['theme'], { wall: string; floor: string; tile: string; band?: string; out?: boolean }>> = {
  station: { wall: '#e7ebf2', floor: '#c9cfda', tile: '#fff', band: '#2f6fb5' },
  platform: { wall: '', floor: '#c3c7cf', tile: '#fff', out: true },
  street: { wall: '', floor: '#a9adb9', tile: '#fff', out: true },
  office: { wall: '#eaf1e6', floor: '#d6d2c6', tile: '#fff', band: '#5b9a74' },
  clinic: { wall: '#e6f4f3', floor: '#d3dfe0', tile: '#fff', band: '#6cc0b8' },
  shop: { wall: '#fdf1df', floor: '#ddd2c4', tile: '#fff', band: '#e05a7a' },
  diner: { wall: '#f6dcb5', floor: '#a97b58', tile: '#7f5839', band: '#b3392d' },
  salon: { wall: '#f4e6ea', floor: '#d8c4b8', tile: '#fff', band: '#7b6aa8' },
  room: { wall: '#efe3cf', floor: '#c9b98a', tile: '#8f8558' },
  corridor: { wall: '#e9dfd2', floor: '#b8b2b0', tile: '#fff', band: '#a07a5c' },
  shelter: { wall: '#f0e2c4', floor: '#cf9a62', tile: '#a8703f', band: '#d9822b' },
};

function Backdrop({ place }: { place: Place }) {
  const th = THEME[place.theme]!;
  if (th.out) return (
    <>
      <R x={-600} y={-900} w={5200} h={1420} f="#a8dcf0" /><R x={-600} y={300} w={5200} h={220} f="#d6eff5" />
      {each(9, i => <><ellipse cx={i * 380 + 90} cy={80 + (i % 3) * 46} rx={78} ry={19} fill="#fff" /><ellipse cx={i * 380 + 140} cy={66 + (i % 3) * 46} rx={48} ry={22} fill="#fff" /></>)}
      {each(26, i => { const h = 130 + (i * 67) % 150; return <><R x={i * 126 - 120} y={504 - h} w={112} h={h} f={i % 2 ? '#b9d3e2' : '#c8deea'} />{each(6, j => <R x={i * 126 - 104 + (j % 3) * 29} y={522 - h + Math.floor(j / 3) * 36} w={17} h={20} f="#e4f1f7" />)}</>; })}
      <R x={-600} y={504} w={5200} h={1600} f={th.floor} />
      {place.theme === 'platform'
        ? <><R x={-600} y={504} w={5200} h={26} f="#6d7280" /><R x={-600} y={540} w={5200} h={22} f="#f2c230" />{each(120, i => <circle cx={i * 40 - 580} cy={551} r={4} fill="#d6a51c" />)}<R x={-600} y={20} w={5200} h={26} f="#6b7390" /></>
        : <><R x={-600} y={504} w={5200} h={10} f="#8c909e" /><R x={-600} y={680} w={5200} h={12} f="#8c909e" /><R x={-600} y={692} w={5200} h={1400} f="#6f7382" />{each(16, i => <R x={i * 300 - 400} y={800} w={150} h={12} r={6} f="#fff" o={0.7} />)}</>}
    </>
  );
  return (
    <>
      <R x={-600} y={-900} w={5200} h={1402} f={th.wall} /><R x={-600} y={500} w={5200} h={1600} f={th.floor} />
      {each(20, i => <path d={`M${i * 200 - 300} 500 L${i * 330 - 1500} 2100`} stroke={th.tile} strokeWidth="3" opacity=".35" />)}
      {[560, 660, 830, 1100].map(y => <R key={y} x={-600} y={y} w={5200} h={3} f={th.tile} o={0.35} />)}
      <R x={-600} y={-900} w={5200} h={935} f="#000" o={0.06} />{each(11, i => <><R x={i * 370 - 100} y={20} w={220} h={15} r={7} f="#fff" /><ellipse cx={i * 370 + 10} cy={590} rx={150} ry={20} fill="#fff" opacity=".22" /></>)}
      {th.band && <R x={-600} y={62} w={5200} h={14} f={th.band} />}<R x={-600} y={490} w={5200} h={12} f="#000" o={0.22} />
    </>
  );
}

export function Scenery({ place, speaking }: { place: Place; speaking?: string }) {
  const people = (behind: boolean): ReactNode => place.npcs.filter(n => n.behind === behind).map(n => (
    <g key={n.name + n.x}>
      <g transform={`translate(${n.x} ${behind ? 552 : LANE - 8}) scale(${n.right ? 1 : -1} 1)`}><Person look={LOOKS[n.look]} talking={speaking === n.name} /></g>
      {speaking === n.name && <Bubble x={n.x} y={behind ? 206 : 270} />}
    </g>
  ));
  return (
    <>
      <Backdrop place={place} />
      {place.props.filter(p => !FRONT.includes(p.p)).map((p, i) => <Draw key={i} p={p} />)}
      {people(true)}
      {place.props.filter(p => FRONT.includes(p.p)).map((p, i) => <Draw key={i} p={p} />)}
      {people(false)}
    </>
  );
}
