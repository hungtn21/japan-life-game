import type { ReactNode } from 'react';
import type { LOOK_IDS } from './schema';

/** Chỗ đứng và tâm camera có tên sẵn trong conbini và phòng trọ của màn 1. */
export const PLACE_X: Record<string, number> = { door: 520, queue: 1850, counter: 2225, home: 1290 };
export const PLACE_CAM: Record<string, number> = { door: 560, queue: 2080, counter: 2370, home: 1400 };
/** stand: chỗ đứng khi tương tác. */
export type SpotInfo = { stand: number; label: string };
export const SPOT: Record<string, SpotInfo> = {
  door: { stand: 500, label: 'Cửa ra vào' },
  magazine: { stand: 780, label: 'Kệ tạp chí' },
  toilet: { stand: 985, label: 'Nhà vệ sinh' },
  bento: { stand: 1270, label: 'Kệ cơm' },
  drink: { stand: 1610, label: 'Tủ đồ uống' },
  queue: { stand: 1850, label: 'Chỗ xếp hàng' },
  regA: { stand: 1985, label: 'Quầy 1' },
  regB: { stand: 2225, label: 'Quầy 2' },
  screen: { stand: 2290, label: 'Màn hình' },
  reader: { stand: 2290, label: 'Máy đọc thẻ' },
  bin: { stand: 2290, label: 'Hộp hóa đơn thừa' },
};
export const PACK = ['#f0b04f', '#e8643c', '#83b35c', '#ffd9c4', '#8a78b8', '#5aa7b8'];

const T = ({ x, y, s, f, children }: { x: number; y: number; s: number; f: string; children: ReactNode }) =>
  <text x={x} y={y} fontSize={s} fill={f} textAnchor="middle" fontWeight="700" className="sign">{children}</text>;
const each = (n: number, f: (i: number) => ReactNode) => Array.from({ length: n }, (_, i) => <g key={i}>{f(i)}</g>);

/* ---------- nhân vật ---------- */
export type Look = { skin: string; hair: string; top: string; topDark: string; leg: string; long?: boolean; uniform?: boolean; scarf?: string; hat?: string; coat?: boolean; male?: boolean };
export const LOOKS: Record<(typeof LOOK_IDS)[number] | 'player', Look> = {
  player: { skin: '#f7cda6', hair: '#33262f', top: '#e8643c', topDark: '#c54c2a', leg: '#36456f', scarf: '#ffcf70' },
  clerkA: { skin: '#f3c6a0', hair: '#4a3434', top: '#1c8c78', topDark: '#136d5e', leg: '#2e3150', uniform: true, male: true },
  clerkB: { skin: '#f9d3b1', hair: '#241f33', top: '#1c8c78', topDark: '#136d5e', leg: '#2e3150', long: true, uniform: true },
  grandma: { skin: '#f3c9a8', hair: '#b9b3c4', top: '#8a78b8', topDark: '#6d5c9c', leg: '#544a5e', long: true },
  student: { skin: '#f2c49b', hair: '#5a3b2c', top: '#3f5f9a', topDark: '#30497a', leg: '#2b2b40', male: true },
  station: { skin: '#f3c6a0', hair: '#2b2733', top: '#2f4a78', topDark: '#223a62', leg: '#223a62', hat: '#223a62', male: true },
  police: { skin: '#f0c097', hair: '#2b2733', top: '#6f9fd0', topDark: '#4f80b5', leg: '#25304f', hat: '#25304f', male: true },
  suit: { skin: '#f3c6a0', hair: '#2f2a35', top: '#3b4364', topDark: '#2b3250', leg: '#2b3250', male: true },
  suitF: { skin: '#f9d3b1', hair: '#5a3b34', top: '#4a5480', topDark: '#38416a', leg: '#2b3250', long: true },
  nurse: { skin: '#f9d3b1', hair: '#4a3434', top: '#7cc6c0', topDark: '#5aa8a2', leg: '#5aa8a2', long: true },
  doctor: { skin: '#f0c097', hair: '#77717f', top: '#f4f6fa', topDark: '#c9d2de', leg: '#4a5480', male: true, coat: true },
  barber: { skin: '#f9d3b1', hair: '#a8633f', top: '#3a3546', topDark: '#2a2636', leg: '#57506a', long: true },
  chef: { skin: '#f0c097', hair: '#2b2733', top: '#f4f1ea', topDark: '#d5cdbd', leg: '#4a4a5c', hat: '#b3392d', male: true },
  neighbor: { skin: '#f3c9a8', hair: '#6d4a3a', top: '#d98a9a', topDark: '#bb6a7c', leg: '#6b5b78', long: true },
  uncle: { skin: '#eeb98c', hair: '#8d8794', top: '#8a9a62', topDark: '#6d7c4a', leg: '#5b5148', male: true },
  friend: { skin: '#f7cda6', hair: '#2f2430', top: '#6cb0a0', topDark: '#4d9384', leg: '#3f4a78', long: true },
  courier: { skin: '#f0c097', hair: '#3a2f2c', top: '#4f8a5b', topDark: '#3a6e46', leg: '#5c5648', hat: '#3a6e46', male: true },
  rescue: { skin: '#f0c097', hair: '#2b2733', top: '#e07b2c', topDark: '#c0631a', leg: '#33405f', hat: '#f4f6fa', male: true },
};

/* ---------- món đồ ---------- */
export function ItemArt({ id, c = '#5aa7b8', t = '' }: { id: string; c?: string; t?: string }) {
  const size = Math.min(24, 104 / Math.max(1, t.length));
  const bottle = (body: string, cap: string, label: string, txt: string) => (
    <><path d="M-13 -46 h26 v12 q12 8 12 22 v50 q0 8 -8 8 h-34 q-8 0 -8 -8 v-50 q0 -14 12 -22z" fill={body} /><rect x="-14" y="-56" width="28" height="13" rx="3" fill={cap} /><rect x="-25" y="-8" width="50" height="32" fill={label} /><T x={0} y={14} s={17} f="#fff">{txt}</T><rect x="-20" y="-28" width="5" height="66" rx="2.5" fill="#fff" opacity=".35" /></>
  );
  switch (id) {
    case 'pack': return <><rect x="-60" y="-34" width="120" height="70" rx="7" fill={c} /><rect x="-60" y="-12" width="120" height="28" fill="#fff" /><T x={0} y={2 + size * 0.36} s={size} f="#2a2540">{t}</T><path d="M-60 -34 h120 l-10 -12 h-100z" fill={c} /><path d="M-60 -34 h120 l-10 -12 h-100z" fill="#fff" opacity=".25" /></>;
    case 'ticket': return <><rect x="-62" y="-28" width="124" height="58" rx="8" fill={c} /><rect x="-55" y="-21" width="110" height="44" rx="5" fill="#fffaf0" /><T x={0} y={1 + size * 0.36} s={size} f="#2a2540">{t}</T></>;
    case 'paper': return <><rect x="-44" y="-56" width="88" height="108" rx="5" fill="#fffdf5" stroke="#d8cbb2" strokeWidth="2" /><rect x="-44" y="-56" width="88" height="24" rx="5" fill={c} /><T x={0} y={-39} s={Math.min(16, 78 / Math.max(1, t.length))} f="#fff">{t}</T><path d="M-30 -14 h60 v42 h-60z M0 -14 v22 M0 8 h30 M-30 14 h18" stroke="#6a6079" strokeWidth="4" fill="none" /></>;
    case 'nori': return <><rect x="-62" y="-30" width="124" height="62" rx="9" fill="#2a2540" /><rect x="-55" y="-23" width="66" height="48" rx="5" fill="#fffaf0" /><rect x="-51" y="-17" width="58" height="35" rx="4" fill="#26382f" /><path d="M-46 -4 q24 -18 48 2" stroke="#d99a4e" strokeWidth="13" strokeLinecap="round" fill="none" /><rect x="17" y="-23" width="39" height="23" rx="4" fill="#f0b04f" /><circle cx="26" cy="13" r="8" fill="#e8643c" /><path d="M38 5 h17 v17 h-17z" fill="#83b35c" /></>;
    case 'soba': return <><rect x="-62" y="-30" width="124" height="62" rx="9" fill="#5a3a35" /><rect x="-55" y="-23" width="74" height="48" rx="5" fill="#d9b98a" />{each(5, i => <path d={`M-50 ${-15 + i * 8} q16 -9 32 0 t32 0`} stroke="#8b6b58" strokeWidth="4.5" fill="none" />)}<circle cx="39" cy="-6" r="14" fill="#2a2540" /><circle cx="39" cy="-6" r="10" fill="#6b3b22" /><rect x="29" y="13" width="21" height="10" rx="3" fill="#83b35c" /></>;
    case 'chicken': return <><path d="M-46 -36 h92 l-5 8 l5 8 v56 l-5 6 h-82 l-5 -6 v-56 l5 -8z" fill="#ffd9c4" /><path d="M-46 -36 h92 l-5 8 l5 8 h-92 l5 -8z" fill="#e8643c" /><path d="M-26 14 q0 -24 28 -24 q28 0 28 20 q-4 22 -34 20 q-22 -2 -22 -16z" fill="#fff3e4" /><path d="M-12 8 q14 -8 30 -2" stroke="#e6b08e" strokeWidth="4" strokeLinecap="round" fill="none" /></>;
    case 'latte': return bottle('#c99a6b', '#5a3a35', '#7a4d38', 'ラテ');
    case 'tea': return bottle('#b5552e', '#ffcf70', '#8e2f2c', '紅茶');
    default: return bottle('#a8702f', '#1c8c78', '#1c6b52', '麦茶');
  }
}
