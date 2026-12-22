import type { ReactNode, Ref } from 'react';
import type { LOOK_IDS } from './schema';

/** Thế giới rộng 2800, sàn bắt đầu ở y=500, nhân vật đi trên y=622. */
export const WORLD = 2800, LANE = 622;
export const PLACE_X: Record<string, number> = { door: 520, queue: 1850, counter: 2225, home: 1290 };
export const PLACE_CAM: Record<string, number> = { door: 560, queue: 2135, counter: 2370, home: 1400 };
/** stand: chỗ đứng khi tương tác; box: vùng bấm; tag: vị trí nhãn. */
export type SpotGeo = { stand: number; label: string; box: [number, number, number, number]; tag: [number, number] };
export const SPOT: Record<string, SpotGeo> = {
  door: { stand: 500, label: 'Cửa ra vào', box: [390, 150, 220, 360], tag: [500, 128] },
  magazine: { stand: 780, label: 'Kệ tạp chí', box: [680, 300, 200, 215], tag: [780, 276] },
  toilet: { stand: 985, label: 'Nhà vệ sinh', box: [915, 170, 140, 340], tag: [985, 146] },
  bento: { stand: 1270, label: 'Kệ cơm', box: [1110, 150, 320, 365], tag: [1270, 128] },
  drink: { stand: 1610, label: 'Tủ đồ uống', box: [1470, 130, 280, 385], tag: [1610, 108] },
  queue: { stand: 1850, label: 'Chỗ xếp hàng', box: [1780, 575, 140, 90], tag: [1850, 690] },
  regA: { stand: 1985, label: 'Quầy 1', box: [1940, 190, 210, 370], tag: [2045, 196] },
  regB: { stand: 2225, label: 'Quầy 2', box: [2280, 190, 180, 370], tag: [2370, 196] },
  screen: { stand: 2290, label: 'Màn hình', box: [2432, 310, 92, 92], tag: [2466, 262] },
  reader: { stand: 2290, label: 'Máy đọc thẻ', box: [2548, 352, 74, 60], tag: [2622, 316] },
  bin: { stand: 2290, label: 'Hộp hóa đơn thừa', box: [2500, 352, 110, 56], tag: [2590, 322] },
};

type RectP = { x: number; y: number; w: number; h: number; f: string; r?: number; o?: number };
export const R = ({ x, y, w, h, f, r = 0, o }: RectP) => <rect x={x} y={y} width={w} height={h} rx={r} fill={f} opacity={o} />;
export const T = ({ x, y, s, f, children }: { x: number; y: number; s: number; f: string; children: ReactNode }) =>
  <text x={x} y={y} fontSize={s} fill={f} textAnchor="middle" fontWeight="700" className="sign">{children}</text>;
export const each = (n: number, f: (i: number) => ReactNode) => Array.from({ length: n }, (_, i) => <g key={i}>{f(i)}</g>);

export function Defs() {
  const lin = (id: string, stops: [string, string][], x2 = 0, y2 = 1) => (
    <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient>
  );
  return (
    <defs>
      {lin('sky', [['0', '#141a3d'], ['.55', '#34336b'], ['1', '#8a5583']])}
      {lin('road', [['0', '#3b3a63'], ['1', '#191b3a']])}
      {lin('wall', [['0', '#ffe9c4'], ['1', '#fff6e2']])}
      {lin('floor', [['0', '#e9dfd0'], ['1', '#b9b3b6']])}
      {lin('wood', [['0', '#e2a066'], ['1', '#bf7543']])}
      {lin('room', [['0', '#3a3560'], ['1', '#6d5275']])}
      {lin('tatami', [['0', '#b7ae72'], ['1', '#6f7049']])}
      {lin('glass', [['0', '#ffffff'], ['1', '#dff1f2']], 1)}
      {lin('beam', [['0', '#ffdf96'], ['1', '#ffdf96']])}
      <radialGradient id="glow"><stop offset="0" stopColor="#ffe3a1" stopOpacity=".85" /><stop offset="1" stopColor="#ffe3a1" stopOpacity="0" /></radialGradient>
    </defs>
  );
}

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

type PersonP = { look: Look; talking?: boolean; basket?: boolean; legL?: Ref<SVGGElement>; legR?: Ref<SVGGElement> };
/** Gốc tọa độ ở giữa hai chân, mặt quay sang phải. */
export function Person({ look: k, talking, basket, legL, legR }: PersonP) {
  const leg = (ref: Ref<SVGGElement> | undefined, x: number, c: string) => (
    <g ref={ref}><rect x={x} y={-112} width={29} height={104} rx={12} fill={c} /><path d={`M${x - 1} -10 q0 -12 14 -12 h8 q20 3 22 16 v4 q0 4 -4 4 h-36 q-4 0 -4 -4z`} fill="#2a2540" /></g>
  );
  return (
    <>
      <ellipse cx="4" cy="2" rx="58" ry="9" fill="#1b1836" opacity=".22" />
      <path d="M-34 -178 L-46 -124" stroke={k.topDark} strokeWidth="25" strokeLinecap="round" />
      <circle cx="-47" cy="-112" r="12" fill={k.skin} />
      {leg(legL, -31, k.leg)}{leg(legR, 3, k.leg)}
      <g className="breathe">
        {k.long && <path d="M-50 -262 q-14 56 -4 92 q42 14 70 -4 l-6 -90z" fill={k.hair} />}
        <path d="M-40 -186 q4 -20 28 -22 h26 q26 2 30 24 l3 86 q0 8 -8 8 h-76 q-8 0 -8 -8z" fill={k.top} />
        <path d="M-40 -186 q4 -20 28 -22 l-6 118 h-19 q-8 0 -8 -8z" fill={k.topDark} opacity=".45" />
        {k.uniform && <><path d="M-6 -208 l12 24 l12 -24z" fill="#fff" /><rect x="-45" y="-140" width="92" height="9" fill="#ffb347" /><rect x="20" y="-172" width="20" height="13" rx="3" fill="#fff8ea" /></>}
        <rect x="-10" y="-222" width="24" height="24" rx="9" fill={k.skin} /><path d="M-10 -212 q14 10 24 0 v6 q-12 9 -24 0z" fill="#b0604a" opacity=".35" />
        {k.coat && <><path d="M-8 -208 l14 40 l14 -40z" fill="#6f9fd0" /><path d="M6 -168 v64" stroke="#c9d2de" strokeWidth="3" /></>}
        {k.scarf && <><path d="M-26 -208 q28 18 56 0 q8 14 -4 20 q-26 10 -50 0 q-10 -8 -2 -20z" fill={k.scarf} /><path d="M-22 -194 l-8 44 q9 6 20 2 l4 -42z" fill="#eeb552" /></>}
        {/* đầu */}
        <ellipse cx="2" cy="-264" rx="50" ry="51" fill={k.skin} />
        <path d="M-49 -252 C-66 -330 -18 -338 6 -334 C46 -336 66 -300 52 -262 C50 -282 42 -292 34 -298 C20 -286 -4 -284 -18 -290 C-22 -272 -28 -262 -34 -240 Q-46 -236 -49 -252z" fill={k.hair} />
        {k.hat && <><path d="M-52 -288 C-54 -346 -10 -350 6 -350 C36 -350 58 -334 54 -288 Q2 -304 -52 -288z" fill={k.hat} /><path d="M10 -298 Q50 -304 74 -286 Q50 -280 12 -286z" fill={k.hat} /><path d="M10 -298 Q50 -304 74 -286 Q50 -280 12 -286z" fill="#000" opacity=".25" /></>}
        <path d="M-22 -318 Q4 -332 30 -318" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".14" />
        <circle cx="-34" cy="-252" r="10" fill={k.skin} /><path d="M-37 -254 q5 -3 6 4" stroke="#b0604a" strokeWidth="2.5" fill="none" />
        <g className="eyes" fill="#2a2036"><ellipse cx="9" cy="-258" rx="5.2" ry="8" /><ellipse cx="37" cy="-258" rx="4.8" ry="8" /></g>
        <circle cx="11" cy="-261" r="1.8" fill="#fff" /><circle cx="39" cy="-261" r="1.8" fill="#fff" />
        <path d="M1 -274 q8 -5 15 -1 M31 -275 q6 -3 11 1" stroke={k.hair} strokeWidth="3.4" strokeLinecap="round" fill="none" />
        <ellipse cx="-2" cy="-242" rx="8" ry="4.5" fill="#ee8d78" opacity=".5" /><ellipse cx="44" cy="-242" rx="6" ry="4.5" fill="#ee8d78" opacity=".5" />
        {talking ? <ellipse className="mouth" cx="25" cy="-236" rx="6" ry="5.5" fill="#8f3a3a" /> : <path d="M18 -237 q7 6 14 0" stroke="#8f3a3a" strokeWidth="3" strokeLinecap="round" fill="none" />}
        {/* tay trước */}
        <path d={basket ? 'M36 -182 Q58 -160 60 -134' : 'M36 -182 L46 -126'} stroke={k.top} strokeWidth="26" strokeLinecap="round" fill="none" />
        <circle cx={basket ? 62 : 48} cy={basket ? -122 : -113} r="12.5" fill={k.skin} />
        {basket && <g transform="translate(62 -112)"><path d="M-30 14 Q0 -34 30 14" stroke="#1d6f61" strokeWidth="5" fill="none" /><path d="M-38 12 h76 l-9 46 q-1 5 -6 5 h-46 q-5 0 -6 -5z" fill="#2bab93" /><path d="M-33 26 h66 M-30 40 h60" stroke="#1d8573" strokeWidth="4" /></g>}
      </g>
    </>
  );
}

export function Bubble({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}><g className="pop">
      <path d="M-44 -62 h88 q18 0 18 18 v16 q0 18 -18 18 h-32 l-14 18 l-2 -18 h-40 q-18 0 -18 -18 v-16 q0 -18 18 -18z" fill="#fff" />
      {[-24, -8, 8, 24].map((d, i) => <rect key={d} className="wave" style={{ animationDelay: `${i * 0.13}s` }} x={d - 4} y={-52} width="7" height="32" rx="3.5" fill="#1c8c78" />)}
    </g></g>
  );
}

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

/* ---------- cửa hàng ---------- */
type StoreP = { basket: string[]; speaking?: 'clerk' | 'other'; queue: boolean; paying: boolean; goods: boolean; night?: boolean };
export const PACK = ['#f0b04f', '#e8643c', '#83b35c', '#ffd9c4', '#8a78b8', '#5aa7b8'];

export function CityNight({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <svg x={x} y={y} width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <rect width={w} height={h} fill="url(#sky)" />
      {each(Math.ceil(w / 70), i => { const bh = 90 + ((i * 53) % 110); return <><R x={i * 70} y={h - bh} w={62} h={bh} f={i % 2 ? '#22274f' : '#2a2f5c'} />{each(8, j => (i * 3 + j * 5) % 3 ? <R x={i * 70 + 11 + (j % 2) * 24} y={h - bh + 14 + Math.floor(j / 2) * 26} w={13} h={14} r={2} f="#ffd27a" /> : null)}</>; })}
    </svg>
  );
}

export function StoreBack({ basket, speaking, queue }: StoreP) {
  const shelfItem = (id: string, x: number, y: number, s: number) => !basket.includes(id) && <g transform={`translate(${x} ${y}) scale(${s})`}><ItemArt id={id} /></g>;
  return (
    <>
      <R x={-400} y={-900} w={3600} h={1400} f="url(#wall)" /><R x={-400} y={500} w={3600} h={1600} f="url(#floor)" />
      {each(16, i => <path d={`M${i * 200 - 100} 500 L${i * 330 - 1140} 2100`} stroke="#fff" strokeWidth="3" opacity=".35" />)}
      {[560, 660, 830, 1100].map(y => <R key={y} x={-400} y={y} w={3600} h={3} f="#fff" o={0.35} />)}
      <R x={-400} y={-900} w={3600} h={935} f="#e9d5b1" />
      {each(8, i => <><R x={i * 370 + 40} y={22} w={230} h={16} r={8} f="#fff" /><ellipse cx={i * 370 + 155} cy={50} rx={190} ry={80} fill="url(#glow)" opacity=".5" /><ellipse cx={i * 370 + 155} cy={590} rx={150} ry={20} fill="#fff" opacity=".35" /></>)}
      <R x={-400} y={64} w={3600} h={12} f="#e8643c" /><R x={-400} y={76} w={3600} h={12} f="#fff" /><R x={-400} y={88} w={3600} h={12} f="#1c8c78" />
      <R x={-400} y={490} w={3600} h={12} f="#a9866a" />
      {/* cửa sổ và cửa */}
      <R x={-120} y={142} w={490} h={352} r={6} f="#7e8ea3" /><CityNight x={-108} y={154} w={466} h={328} />
      <R x={392} y={142} w={216} h={358} r={6} f="#7e8ea3" /><CityNight x={404} y={154} w={192} h={346} /><R x={496} y={154} w={8} h={346} f="#7e8ea3" /><R x={480} y={310} w={7} h={56} r={3} f="#fff" /><R x={513} y={310} w={7} h={56} r={3} f="#fff" />
      <R x={418} y={576} w={164} h={26} r={6} f="#1c8c78" o={0.75} />
      {/* tạp chí */}
      <R x={650} y={142} w={236} h={130} r={6} f="#7e8ea3" /><CityNight x={660} y={152} w={216} h={110} />
      <R x={684} y={302} w={192} h={200} r={8} f="#8b6b58" />{each(3, r => <><R x={692} y={350 + r * 56} w={176} h={8} f="#6d5143" />{each(5, i => <><R x={696 + i * 34} y={310 + r * 56} w={29} h={41} r={2} f={PACK[(i + r * 2) % 6]} /><R x={700 + i * 34} y={315 + r * 56} w={21} h={6} f="#fff" /></>)}</>)}
      <R x={690} y={482} w={180} h={26} r={4} f="#fff" /><T x={780} y={501} s={14} f="#c0392b">立ち読みはご遠慮ください</T>
      {/* nhà vệ sinh */}
      <R x={920} y={170} w={130} h={330} r={6} f="#b98d6c" /><R x={931} y={181} w={108} h={319} r={4} f="#d9b593" /><circle cx={1024} cy={350} r={7} fill="#7a5a45" /><R x={946} y={200} w={78} h={28} r={5} f="#36456f" /><T x={985} y={220} s={17} f="#fff">トイレ</T><R x={954} y={244} w={62} h={72} r={3} f="#fffdf5" />{[256, 268, 280, 292].map(y => <R key={y} x={962} y={y} w={46} h={4} f="#9aa0b5" />)}
      {/* kệ cơm */}
      <R x={1106} y={146} w={328} h={362} r={12} f="#5d7f8c" /><R x={1106} y={146} w={328} h={46} r={12} f="#e8643c" /><T x={1270} y={180} s={29} f="#fff">お弁当・惣菜</T>
      <R x={1118} y={196} w={304} h={300} r={4} f="url(#glass)" />
      {[288, 386, 484].map(y => <g key={y}><R x={1118} y={y} w={304} h={12} f="#9db7bd" />{each(4, i => <R x={1136 + i * 74} y={y + 1} w={36} h={10} r={2} f="#fff" />)}</g>)}
      {shelfItem('nori', 1190, 260, 0.82)}{shelfItem('soba', 1350, 260, 0.82)}{shelfItem('chicken', 1176, 353, 0.72)}
      {each(2, i => <g transform={`translate(${1270 + i * 86} 354) scale(.6)`} opacity=".9"><ItemArt id="chicken" /></g>)}
      {each(4, i => <><path d={`M${1132 + i * 76} 482 l26 -46 l26 46z`} fill="#fffaf0" /><R x={1147 + i * 76} y={460} w={22} h={22} f="#26382f" /></>)}
      {/* tủ nước */}
      <R x={1466} y={126} w={288} h={382} r={12} f="#36456f" /><T x={1610} y={160} s={27} f="#fff">ドリンク</T><R x={1478} y={176} w={264} h={318} r={4} f="#eaf7f8" />
      {[286, 388, 488].map(y => <R key={y} x={1478} y={y} w={264} h={8} f="#a9c3cb" />)}
      {shelfItem('latte', 1530, 248, 0.8)}{shelfItem('tea', 1610, 248, 0.8)}{shelfItem('mugi', 1690, 248, 0.8)}
      {each(2, r => each(7, i => <><R x={1487 + i * 36} y={320 + r * 101} w={27} h={66} r={7} f={PACK[(i * 2 + r) % 6]} /><R x={1492 + i * 36} y={312 + r * 101} w={17} h={10} r={2} f="#fff" /><R x={1487 + i * 36} y={344 + r * 101} w={27} h={20} f="#fff" o={0.75} /></>))}
      <R x={1606} y={176} w={8} h={318} f="#36456f" /><path d="M1492 480 L1560 190 h26 L1518 480z" fill="#fff" opacity=".25" /><path d="M1632 480 L1690 190 h16 L1648 480z" fill="#fff" opacity=".25" />
      {/* vạch xếp hàng */}
      <ellipse cx={1850} cy={632} rx={78} ry={15} fill="#1c8c78" opacity=".85" /><T x={1850} y={638} s={16} f="#fff">お並びください</T>
      {/* sau quầy */}
      <R x={1900} y={118} w={800} h={58} r={8} f="#1c8c78" /><T x={2045} y={157} s={28} f="#fff">レジ 1</T><T x={2370} y={157} s={28} f="#fff">レジ 2</T>
      <R x={2110} y={214} w={170} h={176} r={6} f="#c99a6b" />{each(3, r => <>{each(5, i => <R x={2118 + i * 32} y={222 + r * 56} w={26} h={40} r={2} f={PACK[(i * 5 + r) % 6]} />)}<R x={2110} y={264 + r * 56} w={170} h={8} f="#9c7049" /></>)}
      <R x={2500} y={216} w={190} h={112} r={10} f="#474763" /><R x={2512} y={228} w={128} h={88} r={6} f="#2a2540" /><R x={2518} y={234} w={116} h={76} r={4} f="#ffb347" o={0.85} /><circle cx={2664} cy={250} r={9} fill="#8fe0a0" /><R x={2654} y={276} w={20} h={7} r={3} f="#8b8ba5" /><R x={2654} y={292} w={20} h={7} r={3} f="#8b8ba5" /><T x={2596} y={208} s={17} f="#8b6b58">電子レンジ</T><R x={2480} y={328} w={230} h={12} f="#9c7049" />
      <g transform="translate(2075 552) scale(-1 1)"><Person look={LOOKS.clerkA} /></g>
      <g transform="translate(2370 552) scale(-1 1)"><Person look={LOOKS.clerkB} talking={speaking === 'clerk'} /></g>
      {speaking === 'clerk' && <Bubble x={2370} y={206} />}
      {/* quầy */}
      <R x={1900} y={404} w={800} h={20} r={6} f="#fff3dc" /><R x={1908} y={424} w={784} h={146} f="url(#wood)" /><R x={1908} y={424} w={784} h={10} f="#8a4f2b" o={0.35} />{each(9, i => <R x={1984 + i * 80} y={434} w={3} h={136} f="#8a4f2b" o={0.28} />)}<R x={1908} y={560} w={784} h={12} f="#7a4426" />
      <R x={1912} y={352} w={64} h={46} r={6} f="#36456f" /><R x={1918} y={358} w={52} h={32} r={3} f="#8fd3e0" /><R x={1938} y={396} w={12} h={10} f="#36456f" />
      {queue && <g transform="translate(1985 604)"><Person look={LOOKS.student} /></g>}
      {queue && <g transform="translate(1706 618)"><Person look={LOOKS.grandma} talking={speaking === 'other'} /></g>}
      {speaking === 'other' && <Bubble x={1706} y={272} />}
    </>
  );
}

/** Đồ trên quầy, vẽ sau nhân viên và trước người chơi. */
export function CounterTop({ basket, goods, paying, stub }: { basket: string[]; goods: boolean; paying: boolean; stub: boolean }) {
  return (
    <>
      <R x={2436} y={316} w={84} h={66} r={8} f="#36456f" /><R x={2443} y={323} w={70} h={50} r={4} f={paying ? '#fffdf5' : '#8fd3e0'} /><R x={2470} y={380} w={16} h={26} f="#36456f" />
      {paying && <><T x={2478} y={341} s={13} f="#36456f">4,600円</T><R x={2452} y={348} w={52} h={19} r={5} f="#e8643c" /><T x={2478} y={362} s={13} f="#fff">確認</T></>}
      {stub ? <><path d="M2506 366 h98 l-8 40 h-82z" fill="#5aa7b8" /><path d="M2524 368 l10 -14 l26 6 l-4 10z M2562 368 l8 -18 l20 6 l-6 14z" fill="#fff" /><T x={2555} y={393} s={13} f="#fff">不要レシート</T></>
        : <><path d="M2556 404 l8 -44 q1 -5 6 -5 h40 q5 0 6 5 l6 44z" fill="#474763" /><T x={2590} y={386} s={13} f="#fff">タッチ</T></>}
      {goods && basket.map((id, i) => <g key={id} transform={`translate(${2310 + (i % 2) * 74} ${382 - Math.floor(i / 2) * 34}) scale(.58)`}><ItemArt id={id} /></g>)}
    </>
  );
}

/* ---------- ngoài phố ---------- */
export function Street() {
  return (
    <>
      <R x={-400} y={-900} w={3600} h={1480} f="url(#sky)" /><R x={-400} y={-900} w={3600} h={905} f="#141a3d" />
      {each(60, i => <circle cx={(i * 397) % 2800} cy={(i * 113) % 300 - 60} r={i % 5 ? 1.6 : 2.8} fill="#fff" opacity={0.35 + (i % 4) * 0.15} />)}
      <circle cx={860} cy={70} r={42} fill="#fff1c9" /><circle cx={860} cy={70} r={150} fill="url(#glow)" opacity=".35" />
      {each(22, i => { const x = i * 130 - 20, h = 190 + ((i * 71) % 190); return <><R x={x} y={560 - h} w={116} h={h} f={i % 2 ? '#262a57' : '#2f3166'} />{each(15, j => (i * 5 + j * 7) % 4 < 2 ? <R x={x + 14 + (j % 3) * 32} y={580 - h + Math.floor(j / 3) * 38} w={20} h={22} r={2} f="#ffcf7d" o={0.55 + ((i + j) % 3) * 0.15} /> : null)}</>; })}
      <path d="M-100 60 Q600 170 1000 120 T2900 90 M-100 84 Q600 200 1000 142 T2900 116" stroke="#151938" strokeWidth="4" fill="none" />
      <R x={-400} y={556} w={3600} h={1600} f="url(#road)" /><R x={-400} y={552} w={3600} h={12} f="#7d78a8" />
      {/* cửa hàng */}
      <ellipse cx={1400} cy={390} rx={820} ry={420} fill="url(#glow)" opacity=".55" />
      <R x={960} y={212} w={880} h={344} f="#f3dfbd" /><R x={930} y={150} w={940} h={92} r={8} f="#fff8ea" /><R x={930} y={150} w={940} h={17} r={8} f="#e8643c" /><R x={930} y={226} w={940} h={17} f="#1c8c78" /><T x={1400} y={213} s={42} f="#e8643c">くらしマート</T>
      <R x={990} y={266} w={820} h={290} f="#fff0c2" /><R x={990} y={290} w={300} h={6} f="#fff" />
      {each(2, s => <>{each(3, r => each(7, i => <R x={1008 + s * 510 + i * 38} y={336 + r * 70} w={30} h={46} r={4} f={PACK[(i * 5 + r + s) % 6]} />))}{each(3, r => <R x={1000 + s * 510} y={384 + r * 70} w={280} h={8} f="#b98d6c" />)}</>)}
      <R x={1296} y={266} w={208} h={290} f="#7e8ea3" /><R x={1306} y={276} w={90} h={280} f="#fffbe6" /><R x={1404} y={276} w={90} h={280} f="#fffbe6" /><R x={1000} y={272} w={10} h={284} f="#fff" o={0.4} />
      {/* máy bán nước */}
      <R x={1900} y={318} w={130} h={240} r={8} f="#e9eef7" /><R x={1911} y={332} w={108} h={120} r={4} f="#dff6ff" />{each(3, r => each(4, i => <R x={1919 + i * 25} y={340 + r * 38} w={17} h={28} r={4} f={PACK[(i + r * 3) % 6]} />))}<R x={1926} y={492} w={78} h={34} r={4} f="#36456f" /><ellipse cx={1965} cy={430} rx={170} ry={170} fill="url(#glow)" opacity=".3" />
      {/* đèn đường */}
      <R x={736} y={170} w={11} h={388} f="#1c2048" /><path d="M742 176 q0 -30 34 -30 h26" stroke="#1c2048" strokeWidth="10" fill="none" /><R x={790} y={140} w={48} h={13} r={6} f="#fff1c9" /><path d="M796 152 L690 560 h250 L834 152z" fill="#ffdf96" opacity=".13" />
      {/* ánh sáng hắt xuống đường */}
      <path d="M990 566 h820 l190 260 h-1200z" fill="#ffdf96" opacity=".2" />{each(6, i => <R x={300 + i * 420} y={720} w={210} h={12} r={6} f="#c9c4e6" o={0.35} />)}
    </>
  );
}

/* ---------- phòng trọ ---------- */
export function Home() {
  return (
    <>
      <R x={-400} y={-900} w={3600} h={1400} f="url(#room)" /><R x={-400} y={-900} w={3600} h={905} f="#3a3560" />
      <R x={-400} y={496} w={3600} h={1600} f="url(#tatami)" />{each(9, i => <path d={`M${i * 340 + 40} 500 L${i * 520 - 680} 2100`} stroke="#55603f" strokeWidth="9" />)}<R x={-400} y={690} w={3600} h={9} f="#55603f" /><R x={-400} y={486} w={3600} h={14} f="#2f2a4e" />
      <R x={1590} y={128} w={330} h={250} r={8} f="#d9b593" /><CityNight x={1604} y={142} w={302} h={222} /><R x={1750} y={142} w={9} h={222} f="#d9b593" /><path d="M1572 118 h84 q-10 140 -40 274 h-44z M1938 118 h-84 q10 140 40 274 h44z" fill="#e88a6a" />
      <R x={846} y={360} w={150} h={132} r={4} f="#c8935d" /><R x={846} y={360} w={150} h={16} f="#a97443" /><R x={908} y={360} w={26} h={132} f="#e2bb86" /><R x={870} y={262} w={112} h={98} r={4} f="#d6a46d" /><R x={916} y={262} w={22} h={98} f="#ecca98" /><T x={890} y={446} s={18} f="#7a4d2b">衣類</T>
      <R x={1090} y={150} w={110} h={150} r={3} f="#fffaf0" /><R x={1090} y={150} w={110} h={34} f="#e8643c" /><T x={1145} y={175} s={20} f="#fff">12月</T>{each(20, i => <R x={1100 + (i % 5) * 19} y={196 + Math.floor(i / 5) * 24} w={12} h={12} r={2} f={i === 17 ? '#e8643c' : '#d8d0c4'} />)}
      <R x={1397} y={-900} w={6} h={992} f="#2a2540" /><path d="M1330 124 q0 -40 70 -40 q70 0 70 40z" fill="#fff1c9" /><circle cx={1400} cy={130} r={250} fill="url(#glow)" opacity=".5" /><path d="M1336 126 h128 l330 560 h-788z" fill="url(#beam)" opacity=".13" />
    </>
  );
}
export function HomeTable({ prop }: { prop?: 'hot' | 'cold' | 'other' }) {
  return (
    <>
      <ellipse cx={1420} cy={660} rx={300} ry={24} fill="#1b1836" opacity=".3" />
      <R x={1190} y={548} w={34} h={104} r={8} f="#7a4426" /><R x={1616} y={548} w={34} h={104} r={8} f="#7a4426" /><R x={1150} y={524} w={540} h={30} r={12} f="#b8733f" /><R x={1150} y={524} w={540} h={10} r={5} f="#d9955c" />
      <g transform="translate(1440 494)">{prop === 'other' ? <ItemArt id="soba" /> : <ItemArt id="nori" />}</g>
      {prop === 'hot' && [-34, 0, 34].map((d, i) => <path key={d} className="steam" style={{ animationDelay: `${i * 0.5}s` }} d={`M${1440 + d} 448 q-13 -18 0 -36 t0 -36`} stroke="#fff" strokeWidth="8" strokeLinecap="round" fill="none" />)}
      {prop === 'cold' && <g stroke="#bfe3ff" strokeWidth="5" strokeLinecap="round">{[1386, 1494].map(x => <path key={x} d={`M${x} 414 v28 M${x - 12} 421 l24 14 M${x + 12} 421 l-24 14`} />)}</g>}
    </>
  );
}
