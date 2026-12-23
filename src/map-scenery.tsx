import type { ReactNode } from 'react';

const each = (n: number, f: (i: number) => ReactNode) => Array.from({ length: n }, (_, i) => <g key={i}>{f(i)}</g>);
type At = { x: number; y: number; s?: number };
const Put = ({ x, y, s = 1, children }: At & { children: ReactNode }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>;

/* Các hình đều có gốc ở giữa chân. */
const Tree = ({ c, d, ...at }: At & { c: string; d: string }) => (
  <Put {...at}><ellipse cy="2" rx="46" ry="9" fill="#0002" /><path d="M-8 0 L-5 -62 h10 L8 0z" fill="#8a5a44" />
    <circle cx="-26" cy="-74" r="30" fill={d} /><circle cx="27" cy="-72" r="31" fill={d} /><circle cy="-100" r="38" fill={c} /><circle cx="-13" cy="-112" r="12" fill="#fff" opacity=".35" /></Put>
);
const Cloud = (at: At) => <Put {...at}><path d="M-70 0 a24 24 0 0 1 8 -46 a38 38 0 0 1 68 -14 a30 30 0 0 1 50 18 a21 21 0 0 1 8 42z" fill="#fff" opacity=".9" /></Put>;
const Torii = (at: At) => (
  <Put {...at}><ellipse cy="2" rx="80" ry="9" fill="#0002" /><path d="M-58 0 L-50 -128 h16 L-40 0z M58 0 L50 -128 h-16 L40 0z" fill="#e2482d" /><rect x="-66" y="-106" width="132" height="13" fill="#e2482d" />
    <path d="M-88 -150 Q0 -128 88 -150 l-6 24 Q0 -112 -82 -126z" fill="#e2482d" /><path d="M-92 -160 Q0 -136 92 -160 l-4 12 Q0 -126 -88 -148z" fill="#4a2b3f" /></Put>
);
const Shop = ({ c, t, ...at }: At & { c: string; t: string }) => (
  <Put {...at}><ellipse cy="2" rx="92" ry="10" fill="#0002" /><rect x="-76" y="-104" width="152" height="104" rx="8" fill="#fffaf0" /><rect x="-86" y="-134" width="172" height="42" rx="12" fill={c} /><text y="-104" textAnchor="middle" fontSize="25" fontWeight="700" fill="#fff" className="sign">{t}</text>
    {each(8, i => <path d={`M${-80 + i * 20} -92 h20 v16 a10 10 0 0 1 -20 0z`} fill={i % 2 ? '#fff' : c} />)}<rect x="-18" y="-58" width="36" height="58" rx="4" fill="#8fd3e0" /><rect x="-64" y="-54" width="34" height="32" rx="5" fill="#ffd97a" /><rect x="30" y="-54" width="34" height="32" rx="5" fill="#ffd97a" /></Put>
);
const Tower = ({ c, w = 80, h = 210, night, ...at }: At & { c: string; w?: number; h?: number; night?: boolean }) => (
  <Put {...at}><rect x={-w / 2} y={-h} width={w} height={h} rx="10" fill={c} />{each(Math.floor(h / 34) * 3 - 3, i => <rect x={-w / 2 + 12 + (i % 3) * (w - 24) / 3} y={-h + 16 + Math.floor(i / 3) * 34} width={(w - 24) / 3 - 6} height="19" rx="4" fill={night ? ((i * 7) % 5 < 3 ? '#ffd97a' : '#5b57a0') : '#e8f8ff'} />)}</Put>
);
const Lantern = (at: At) => <Put {...at}><path d="M0 -92 V-66" stroke="#4a2b3f" strokeWidth="4" /><rect x="-13" y="-70" width="26" height="8" rx="3" fill="#4a2b3f" /><ellipse cy="-34" rx="27" ry="31" fill="#ff6b4a" /><path d="M-25 -44 h50 M-27 -32 h54 M-24 -20 h48" stroke="#c93f26" strokeWidth="2.5" /><rect x="-13" y="-8" width="26" height="8" rx="3" fill="#4a2b3f" /></Put>;
const Fuji = ({ c, ...at }: At & { c: string }) => <Put {...at}><path d="M-330 0 Q-130 -60 -58 -240 Q0 -262 58 -240 Q130 -60 330 0z" fill={c} /><path d="M-92 -168 Q-70 -206 -58 -240 Q0 -262 58 -240 Q70 -206 92 -168 l-30 -16 l-26 30 l-34 -28 l-32 30 l-26 -32z" fill="#fff" /></Put>;
const Hill = ({ y, c, k }: { y: number; c: string; k: number }) => <path d={`M0 ${y} Q${180 + k} ${y - 90} 420 ${y - 20} T820 ${y - 26} T1200 ${y - 50} V900 H0z`} fill={c} />;

/** Phong cảnh của từng chương, khung 1200 x 800; màn hẹp chỉ thấy khoảng giữa (x từ 400 tới 800). */
export const SCENES: ReactNode[] = [
  <>
    <Cloud x={470} y={130} /><Cloud x={1010} y={190} s={1.3} /><Cloud x={150} y={230} s={1.2} />
    <Hill y={330} c="#c4ecb0" k={0} /><Hill y={520} c="#a9e096" k={120} /><Hill y={700} c="#8fd281" k={-60} />
    <Tree x={110} y={420} s={1.4} c="#ffb7d0" d="#ff9abd" /><Tree x={290} y={560} s={1.7} c="#ffc4da" d="#ffa5c5" /><Tree x={905} y={410} s={1.3} c="#ffb7d0" d="#ff9abd" /><Tree x={1110} y={600} s={1.8} c="#ffc4da" d="#ffa5c5" /><Tree x={440} y={335} s={0.8} c="#ffb7d0" d="#ff9abd" /><Tree x={770} y={690} s={0.8} c="#ffc4da" d="#ffa5c5" />
    <Shop x={170} y={720} s={1.4} c="#1cab8f" t="コンビニ" /><Shop x={980} y={770} s={1.3} c="#ff7a4d" t="食堂" />
  </>,
  <>
    <Cloud x={730} y={110} /><Cloud x={210} y={150} s={1.4} /><Cloud x={1040} y={90} s={1.1} />
    {each(13, i => <Tower x={40 + i * 95} y={390} w={82} h={120 + ((i * 53) % 130)} c={i % 2 ? '#8fcdf0' : '#a8daf5'} />)}
    <Hill y={390} c="#8fe0c4" k={60} /><Hill y={560} c="#74d3b2" k={-40} /><Hill y={730} c="#5fc6a2" k={80} />
    <Tower x={110} y={600} s={1.3} c="#ff9f7a" /><Tower x={260} y={620} s={1.2} h={150} c="#7d9df0" /><Shop x={990} y={570} s={1.4} c="#5b8def" t="市役所" /><Shop x={210} y={790} s={1.2} c="#e05a9a" t="銀行" /><Tree x={1120} y={740} s={1.6} c="#4fbf83" d="#3fa973" /><Tree x={430} y={530} s={0.8} c="#4fbf83" d="#3fa973" /><Tree x={880} y={760} s={1.2} c="#4fbf83" d="#3fa973" />
  </>,
  <>
    <circle cx="820" cy="150" r="70" fill="#fff3c4" /><circle cx="820" cy="150" r="110" fill="#fff3c4" opacity=".35" />
    <Fuji x={300} y={350} s={1.1} c="#a68fd0" /><Cloud x={560} y={150} s={0.9} /><Cloud x={1080} y={250} s={1.2} />
    <Hill y={360} c="#ffca7a" k={20} /><Hill y={540} c="#ffb35c" k={140} /><Hill y={720} c="#f79a48" k={-30} />
    <Torii x={990} y={540} s={1.6} /><Tree x={130} y={510} s={1.6} c="#ff7f4d" d="#e8603a" /><Tree x={300} y={640} s={1.5} c="#ffa63d" d="#f08a2a" /><Tree x={1120} y={730} s={1.6} c="#ff7f4d" d="#e8603a" /><Tree x={765} y={400} s={0.8} c="#ff7f4d" d="#e8603a" /><Shop x={180} y={790} s={1.3} c="#c9503c" t="薬局" /><Tree x={860} y={780} s={1.2} c="#ffa63d" d="#f08a2a" />
  </>,
  <>
    {each(46, i => <circle cx={(i * 263) % 1200} cy={(i * 97) % 330 + 10} r={i % 4 ? 2.2 : 4} fill="#fff" opacity={0.5 + (i % 3) * 0.2} />)}
    <circle cx="455" cy="150" r="48" fill="#fff1c9" /><circle cx="455" cy="150" r="84" fill="#fff1c9" opacity=".18" />
    {each(13, i => <Tower night x={40 + i * 95} y={470} w={84} h={150 + ((i * 71) % 170)} c={i % 2 ? '#4b469a' : '#5a52ad'} />)}
    <path d="M905 470 L950 130 L995 470z" fill="#ff6b5a" /><path d="M922 340 h56 M914 400 h72 M934 250 h32" stroke="#fff" strokeWidth="9" /><path d="M950 130 v-60" stroke="#ff6b5a" strokeWidth="7" />
    <Hill y={480} c="#453f8c" k={40} /><Hill y={620} c="#3a3579" k={-60} /><Hill y={750} c="#312c69" k={90} />
    <Shop x={170} y={660} s={1.4} c="#7a5bd6" t="面接" /><Torii x={1060} y={730} s={1.4} />{each(5, i => <Lantern x={250 + i * 175} y={i % 2 ? 790 : 770} s={0.9} />)}
  </>,
];
