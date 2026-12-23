import * as THREE from 'three';
import { PACK } from '../world';
import { cityView, Kit, range } from './kit';
import { drawProp } from './props';

export type StoreState = { basket: string[]; queue: boolean; goods: boolean; paying: boolean; stub: boolean };

const BOTTLE: Record<string, [string, string]> = { latte: ['#c99a6b', '#7a4d38'], tea: ['#b5552e', '#8e2f2c'], mugi: ['#a8702f', '#1c6b52'] };
/** Món đồ có thể mua, đặt đáy tại (x, y, z). */
export function product(k: Kit, id: string, x: number, y: number, z: number, s = 1) {
  if (BOTTLE[id]) {
    const [body, label] = BOTTLE[id];
    return k.cyl(x, y, z, 0.17 * s, 0.17 * s, 0.5 * s, body).cyl(x, y + 0.14 * s, z, 0.175 * s, 0.175 * s, 0.2 * s, label).cyl(x, y + 0.5 * s, z, 0.07 * s, 0.17 * s, 0.12 * s, body).cyl(x, y + 0.62 * s, z, 0.075 * s, 0.075 * s, 0.07 * s, '#fff8ea');
  }
  if (id === 'chicken') return k.box(x, y, z, 0.6 * s, 0.45 * s, 0.3 * s, '#ffd9c4', 0.08 * s).box(x, y + 0.36 * s, z, 0.62 * s, 0.12 * s, 0.31 * s, '#e8643c', 0.03);
  const tray = id === 'soba' ? '#5a3a35' : '#2a2540';
  k.box(x, y, z, 0.95 * s, 0.14 * s, 0.6 * s, tray, 0.05 * s).box(x - 0.17 * s, y + 0.1 * s, z, 0.5 * s, 0.09 * s, 0.46 * s, id === 'soba' ? '#c9a87c' : '#fffaf0', 0.03);
  if (id === 'soba') return k.cyl(x + 0.28 * s, y + 0.1 * s, z - 0.05 * s, 0.13 * s, 0.13 * s, 0.1 * s, '#6b3b22');
  return k.box(x - 0.17 * s, y + 0.17 * s, z, 0.42 * s, 0.05 * s, 0.36 * s, '#26382f').box(x - 0.17 * s, y + 0.21 * s, z, 0.34 * s, 0.08 * s, 0.13 * s, '#d99a4e', 0.03).box(x + 0.27 * s, y + 0.1 * s, z - 0.12 * s, 0.26 * s, 0.1 * s, 0.18 * s, '#f0b04f', 0.03).ball(x + 0.2 * s, y + 0.17 * s, z + 0.13 * s, 0.07 * s, '#e8643c').box(x + 0.34 * s, y + 0.1 * s, z + 0.12 * s, 0.13 * s, 0.1 * s, 0.13 * s, '#83b35c');
}

/** Conbini của màn 1. Khóa là id vật bấm được; '' là phần chỉ để nhìn. */
export function konbini(s: StoreState): [string, THREE.Group][] {
  const out: [string, THREE.Group][] = [];
  const part = (id: string, x: number, z: number, f: (k: Kit) => void) => { const k = new Kit(x, z); f(k); out.push([id, k.end()]); };
  const onShelf = (id: string) => !s.basket.includes(id);

  part('', 1.6, 0.06, k => k.box(0, 0.5, 0, 4.6, 3, 0.14, '#7e8ea3').paint(0, 2, 0.08, 4.4, 2.8, cityView(true)));
  part('door', 5, 0.08, k => {
    k.box(0, 0, 0, 2.3, 3.5, 0.18, '#7e8ea3', 0.03).paint(0, 1.7, 0.1, 2.06, 3.3, cityView(true)).box(0, 0, 0.12, 0.08, 3.4, 0.05, '#7e8ea3').sign('自動ドア', 0, 2.2, 0.14, 1, 0.26, { bg: '#1c8c78', fg: '#fff' });
    for (const d of [-1, 1]) k.box(d * 0.17, 1.2, 0.16, 0.06, 0.6, 0.06, '#fff');
    k.box(0, 0, 1.2, 1.9, 0.04, 1.2, '#1c8c78', 0.015);
  });
  part('magazine', 7.8, 0.6, k => {
    k.box(0, 0, -0.3, 1.95, 2.1, 0.12, '#6d5143');
    range(3).forEach(r => { k.box(0, 0.15 + r * 0.6, 0.25 - r * 0.2, 1.95, 0.08, 0.5, '#8b6b58'); range(5).forEach(i => k.add(new THREE.BoxGeometry(0.32, 0.46, 0.04), PACK[(i + r * 2) % 6], [-0.74 + i * 0.37, 0.48 + r * 0.6, 0.22 - r * 0.2], [-0.25, 0, 0])); });
    k.sign('立ち読みはご遠慮ください', 0, 2.3, -0.2, 1.9, 0.3, { fg: '#c0392b' });
  });
  out.push(['toilet', drawProp({ p: 'door', x: 985, t: 'トイレ', c: '#d9b593', w: 135 }, false)]);
  part('bento', 12.7, 0.6, k => {
    k.box(0, 0, -0.45, 3.3, 3.5, 0.12, '#466873').box(0, 3.1, 0, 3.3, 0.5, 1, '#e8643c', 0.06).sign('お弁当・惣菜', 0, 3.35, 0.52, 3.1, 0.42, { bg: '#e8643c', fg: '#fff' });
    for (const d of [-1, 1]) k.box(d * 1.6, 0, 0, 0.1, 3.2, 1, '#5d7f8c');
    [0.35, 1.25, 2.15].forEach(y => k.box(0, y, 0, 3.1, 0.1, 0.9, '#dbe7ea').box(0, y - 0.02, 0.46, 3.1, 0.14, 0.03, '#fff'));
    if (onShelf('nori')) product(k, 'nori', -0.8, 2.25, 0.1); if (onShelf('soba')) product(k, 'soba', 0.75, 2.25, 0.1);
    if (onShelf('chicken')) product(k, 'chicken', -0.95, 1.35, 0.15); range(2).forEach(i => product(k, 'chicken', 0.1 + i * 0.8, 1.35, 0.05, 0.85));
    range(5).forEach(i => k.add(new THREE.CylinderGeometry(0.3, 0.3, 0.22, 3), '#fffaf0', [-1.2 + i * 0.6, 0.62, 0.1], [Math.PI / 2, 0, 0]).box(-1.2 + i * 0.6, 0.46, 0.22, 0.2, 0.2, 0.03, '#26382f'));
  });
  part('drink', 16.1, 0.55, k => {
    k.box(0, 0, -0.4, 2.9, 3.7, 0.14, '#2d3a5e').box(0, 3.2, 0, 2.9, 0.5, 0.95, '#36456f', 0.05).sign('ドリンク', 0, 3.45, 0.49, 2.7, 0.42, { bg: '#36456f', fg: '#fff' }).box(0, 0.2, -0.3, 2.7, 3, 0.04, '#eaf7f8', 0, 'lit');
    for (const x of [-1.4, 0, 1.4]) k.box(x, 0, x ? 0 : 0.42, 0.1, 3.3, x ? 0.95 : 0.08, '#36456f');
    [0.25, 1.2, 2.15].forEach(y => k.box(0, y, 0, 2.7, 0.07, 0.75, '#a9c3cb'));
    ['latte', 'tea', 'mugi'].forEach((id, i) => { if (onShelf(id)) product(k, id, [-0.8, 0.35, 0.95][i], 2.22, 0.15, 1.15); });
    range(2).forEach(r => range(8).forEach(i => k.cyl(-1.14 + i * 0.325, 0.32 + r * 0.95, 0.15, 0.12, 0.12, 0.55, PACK[(i * 2 + r) % 6]).cyl(-1.14 + i * 0.325, 0.87 + r * 0.95, 0.15, 0.06, 0.06, 0.1, '#fff')));
    k.box(-0.7, 0.2, 0.44, 1.3, 3, 0.03, '#dff4ff', 0, 'glass').box(0.7, 0.2, 0.44, 1.3, 3, 0.03, '#dff4ff', 0, 'glass');
  });
  part('queue', 18.5, 4.4, k => k.cyl(0, 0, 0, 0.85, 0.85, 0.03, '#1c8c78').sign('お並び\nください', 0, 0.04, 0, 1.2, 0.7, { bg: '#1c8c78', fg: '#fff', flat: true }));
  // quầy thu ngân
  part('', 23, 2.5, k => {
    k.box(0, 0, 0, 7.9, 1.52, 0.95, '#d08a55', 0.03).box(0, 1.5, 0, 8, 0.16, 1.15, '#fff3dc', 0.05).box(0, 0, 0.02, 7.95, 0.14, 0.98, '#7a4426');
    range(9).forEach(i => k.box(-3.2 + i * 0.8, 0.14, 0.48, 0.03, 1.34, 0.02, '#a9683d'));
    k.box(-3.4, 1.66, 0, 0.7, 0.2, 0.5, '#36456f', 0.05).box(-3.4, 1.85, -0.05, 0.62, 0.45, 0.08, '#36456f', 0.03).box(-3.4, 1.9, 0, 0.52, 0.34, 0.02, '#8fd3e0', 0, 'lit');
    if (s.goods) s.basket.forEach((id, i) => product(k, id, 0.25 + (i % 2) * 0.75, 1.66, 0.25 - Math.floor(i / 2) * 0.4, 0.75));
  });
  part('', 23, 0.4, k => {
    k.sign('レジ 1', -2.5, 4.1, 0.4, 1.6, 0.55, { bg: '#1c8c78', fg: '#fff' }).sign('レジ 2', 0.7, 4.1, 0.4, 1.6, 0.55, { bg: '#1c8c78', fg: '#fff' }).box(0, 3.75, 0.3, 8, 0.7, 0.12, '#1c8c78', 0.05);
    k.box(-0.9, 1.1, 0, 1.8, 2, 0.6, '#c99a6b', 0.03); range(3).forEach(r => range(5).forEach(i => k.box(-1.62 + i * 0.36, 1.2 + r * 0.62, 0.22, 0.28, 0.44, 0.24, PACK[(i * 5 + r) % 6], 0.02)));
    k.box(3, 0, 0, 2, 1.7, 0.75, '#9c7049', 0.03).box(3, 1.7, 0, 1.8, 1.05, 0.7, '#474763', 0.06).box(2.8, 1.85, 0.34, 1.15, 0.75, 0.05, '#ffb347', 0, 'lit').ball(3.68, 2.45, 0.36, 0.08, '#8fe0a0').sign('電子レンジ', 3, 2.95, 0.36, 1.1, 0.28);
  });
  part('screen', 24.78, 2.65, k => { k.cyl(0, 1.66, -0.05, 0.07, 0.18, 0.26, '#36456f').box(0, 1.88, 0, 0.9, 0.68, 0.1, '#36456f', 0.04); if (s.paying) k.sign('4,600円\n［確認］', 0, 2.22, 0.06, 0.8, 0.58, { fg: '#c0431f' }); else k.box(0, 1.94, 0.05, 0.78, 0.55, 0.01, '#8fd3e0', 0, 'lit'); });
  if (s.stub) part('bin', 25.75, 2.7, k => k.box(0, 1.66, 0, 0.95, 0.42, 0.55, '#5aa7b8', 0.05).box(-0.15, 2, 0, 0.3, 0.16, 0.03, '#fff').box(0.2, 1.98, 0.08, 0.25, 0.2, 0.03, '#fff').sign('不要レシート', 0, 1.87, 0.285, 0.9, 0.24, { bg: '#5aa7b8', fg: '#fff' }));
  else part('reader', 25.9, 2.7, k => k.box(0, 1.66, 0, 0.62, 0.42, 0.5, '#474763', 0.08).sign('タッチ', 0, 1.88, 0.26, 0.5, 0.24, { bg: '#5ac8f0' }));
  return out;
}

/** Phòng trọ của màn 1, có bàn ăn. */
export function home(food?: 'hot' | 'cold' | 'other') {
  const k = new Kit();
  k.box(17.5, 1.25, 0.06, 3.3, 2.5, 0.16, '#d9b593', 0.03).paint(17.5, 2.5, 0.16, 3, 2.2, cityView(true)).box(17.5, 1.3, 0.18, 0.08, 2.4, 0.05, '#d9b593').box(17.5, 3.85, 0.25, 4.3, 0.08, 0.08, '#8a5f43');
  for (const s of [-1, 1]) k.box(17.5 + s * 1.75, 0.8, 0.25, 0.7, 3.05, 0.14, '#e88a6a', 0.06);
  k.box(9.2, 0, 0.8, 1.6, 1.3, 1.2, '#c8935d', 0.03).box(9.2, 0.01, 0.8, 0.26, 1.31, 1.22, '#e2bb86').box(9.2, 1.3, 0.75, 1.1, 0.95, 0.9, '#d6a46d', 0.03).sign('衣類', 8.8, 0.6, 1.42, 0.6, 0.4);
  k.sign('12月\n\n18', 11.4, 2.7, 0.05, 1, 1.4, { top: '#e8643c' });
  k.box(14, 0.4, 0.9, 3, 0.35, 1.4, '#fff', 0.12).box(14.5, 0.55, 0.9, 2, 0.28, 1.45, '#8a78b8', 0.1).box(12.85, 0.72, 0.9, 0.6, 0.2, 0.9, '#d9eef0', 0.08).box(14, 0, 0.9, 3.1, 0.42, 1.5, '#b9804f', 0.04);
  k.cyl(14.2, 0, 5.3, 1.75, 1.75, 0.03, '#d98a7a').cyl(14.2, 0.75, 5.3, 1.2, 1.2, 0.14, '#c98149').cyl(14.2, 0, 5.3, 0.16, 0.6, 0.76, '#7a4426');
  product(k, food === 'other' ? 'soba' : 'nori', 14.2, 0.9, 5.4, 1.25).cyl(13.4, 0.9, 5.3, 0.13, 0.1, 0.26, '#8fd3e0');
  if (food === 'cold') for (const x of [13.7, 14.7]) range(3).forEach(i => k.add(new THREE.BoxGeometry(0.05, 0.42, 0.04), '#9fd6ff', [x, 1.75, 5.4], [0, 0, (i * Math.PI) / 3], undefined, 'lit'));
  return k.end();
}
