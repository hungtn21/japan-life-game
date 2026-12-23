import * as THREE from 'three';
import type { Place } from '../schema';
import { PACK } from '../world';
import { cityView, Kit, range } from './kit';

export type Prop = Place['props'][number];
/** Bề rộng mặc định và vị trí z của từng loại vật. Lối đi của người chơi nằm phía trước z = 3.9. */
const SIZE: Record<Prop['p'], [w: number, z: number]> = {
  gate: [3.3, 2.5], machine: [1.4, 0.6], train: [9.8, -1.3], board: [3, 1.1], poster: [1.3, 0.1], counter: [3.8, 2.5], shelf: [3, 0.6],
  table: [2.4, 2.5], door: [1.6, 0.06], window: [2.8, 0.06], seats: [2.8, 1.5], plant: [0.9, 1.1], clock: [0.8, 0.08], bed: [3, 1.6],
  desk: [2.4, 2.4], mirror: [1.7, 0.3], sofa: [2.7, 1.5], tree: [1.7, 2.4], house: [4.2, -0.9], vending: [1.4, 0.7], bin: [1.2, 1.8], boxes: [1.5, 1.1],
  locker: [2.4, 0.5], koban: [3.6, -0.7], phone: [0.9, 1.1], stairs: [2.4, 0.9], elevator: [1.7, 0.15], building: [4.2, -1.1], river: [9, 0.9], water: [1.1, 0.6], lamp: [0.8, 2.8],
};

/** Hàng hóa nhiều màu xếp trên một tầng kệ. */
export const goods = (k: Kit, w: number, y: number, z: number, seed: number, h = 0.5) =>
  range(w / 0.42).forEach(i => { if ((i * 3 + seed) % 7) k.box(-w / 2 + 0.26 + i * 0.42, y, z, 0.33, h - (i % 2) * 0.1, 0.34, PACK[(i * 2 + seed) % 6], 0.04); });

export function drawProp(p: Prop, outdoor: boolean): THREE.Group {
  const [dw, z] = SIZE[p.p], w = p.w ? p.w / 100 : dw, k = new Kit(p.x / 100, outdoor && p.p === 'poster' ? 2.2 : z);
  const c = p.c ?? '#1c8c78', t = p.t, white = { bg: c, fg: '#fff' };
  switch (p.p) {
    case 'gate':
      range(4).forEach(i => { const x = -w / 2 + 0.22 + i * (w - 0.44) / 3; k.box(x, 0, 0, 0.42, 1.15, 1.7, '#eef1f6', 0.09).box(x, 1.12, 0, 0.44, 0.08, 1.72, '#36456f', 0.03).box(x, 1.2, 0.5, 0.26, 0.03, 0.36, '#5ac8f0', 0, 'lit'); });
      range(3).forEach(i => { const x = -w / 2 + 0.22 + (i + 0.5) * (w - 0.44) / 3; for (const s of [-1, 1]) k.box(x + s * 0.17, 0.45, 0, 0.28, 0.5, 0.07, i === 1 ? '#e8643c' : '#8fd3e0', 0.03); });
      break;
    case 'machine':
      k.box(0, 0, 0, w, 2.7, 0.9, '#e6ebf2', 0.08).sign(t ?? '', 0, 2.44, 0.47, w - 0.08, 0.44, white).box(0, 1.25, 0.42, w - 0.22, 0.92, 0.1, '#2a2540', 0.04);
      range(6).forEach(i => k.box((i % 3 - 1) * (w - 0.36) / 3, 1.76 - Math.floor(i / 3) * 0.4, 0.48, (w - 0.36) / 3 - 0.06, 0.32, 0.03, PACK[i], 0, 'lit'));
      k.box(0, 0.85, 0.52, w - 0.2, 0.1, 0.34, '#8fa0b8', 0.04).box(-0.3, 1.02, 0.45, 0.4, 0.07, 0.05, '#2a2540').box(0, 0.35, 0.44, w - 0.5, 0.3, 0.06, '#8fa0b8');
      break;
    case 'train':
      k.box(0, -0.35, 0, w, 3.5, 2.5, '#eef1f6', 0.35).box(0, 0.85, 0, w + 0.02, 0.28, 2.53, c).box(0, -0.65, 0, w - 0.6, 0.35, 2.1, '#33364f').box(0, 3.12, 0, w - 1.4, 0.18, 1.5, '#aeb8c8', 0.06);
      range(w / 3.2).forEach(i => {
        const x = -w / 2 + 0.95 + i * 3.26;
        k.box(x, 0, 1.24, 1.22, 2.45, 0.06, '#cbd3df', 0.02);
        for (const s of [-1, 1]) k.box(x + s * 0.29, 1.3, 1.29, 0.44, 0.95, 0.02, '#8fd3e0', 0, 'lit');
        if (x + 2.4 < w / 2) k.box(x + 1.6, 1.35, 1.26, 1.45, 0.95, 0.03, '#b5e4f0', 0, 'lit');
      });
      k.sign(t ?? '', 0, 2.75, 1.3, 2.7, 0.42, { bg: '#1d1d2e', fg: '#ffb347' });
      break;
    case 'board':
      for (const s of [-1, 1]) k.box(s * (w / 2 - 0.3), 3.8, 0, 0.06, 1.5, 0.06, '#6b7390');
      k.box(0, 3.12, 0, w + 0.1, 0.74, 0.2, '#36456f', 0.06).sign(t ?? '', 0, 3.49, 0.11, w, 0.64, white);
      break;
    case 'poster': {
      if (outdoor) k.cyl(0, 0, -0.08, 0.06, 0.06, 1.3, '#56607f').box(0, 1.15, -0.03, w + 0.14, 1.68, 0.08, '#56607f', 0.03);
      else k.box(0, 1.17, -0.03, w + 0.1, 1.64, 0.05, '#c98149', 0.02);
      k.sign(t ?? '', 0, 1.99, 0.02, w, 1.52, { top: c });
      break;
    }
    case 'counter':
      k.box(0, 0, 0, w - 0.14, 1.52, 0.95, '#d08a55', 0.04).box(0, 1.5, 0.02, w, 0.16, 1.15, '#fff3dc', 0.06).box(0, 0, 0.02, w - 0.1, 0.14, 0.98, '#7a4426');
      range(w / 0.8).forEach(i => k.box(-w / 2 + 0.8 + i * 0.8, 0.14, 0.48, 0.03, 1.34, 0.02, '#a9683d'));
      if (t) k.sign(t, 0, 0.92, 0.51, Math.min(2.2, w - 0.28), 0.56, white);
      break;
    case 'shelf':
      k.box(0, 0, -0.4, w, 3.3, 0.12, '#466873').box(0, 2.85, 0, w, 0.5, 0.95, c, 0.06).sign(t ?? '', 0, 3.1, 0.49, w - 0.1, 0.42, white);
      for (const s of [-1, 1]) k.box(s * (w / 2 - 0.05), 0, 0, 0.1, 2.9, 0.9, '#5d7f8c');
      range(4).forEach(r => { k.box(0, 0.12 + r * 0.7, 0, w - 0.2, 0.08, 0.86, '#dbe7ea'); if (r < 4) goods(k, w - 0.25, 0.2 + r * 0.7, 0.1, r * 2 + p.x, 0.46); });
      break;
    case 'table':
      for (const sx of [-1, 1]) { for (const sz of [-1, 1]) k.box(sx * (w / 2 - 0.2), 0, sz * 0.4, 0.13, 1.05, 0.13, '#7a4426'); k.box(sx * (w / 2 + 0.1), 0.62, -0.15, 0.6, 0.1, 0.6, '#e8a06a', 0.05).cyl(sx * (w / 2 + 0.1), 0, -0.15, 0.06, 0.2, 0.62, '#7a4426'); }
      k.box(0, 1.03, 0, w, 0.13, 1.2, '#c98149', 0.05).cyl(-0.4, 1.16, 0.1, 0.13, 0.1, 0.22, '#8fd3e0').box(0.35, 1.16, 0, 0.3, 0.3, 0.2, '#fffdf5', 0.03);
      if (t) k.sign(t, 0, 0.8, 0.62, w * 0.6, 0.4);
      break;
    case 'door':
      k.box(0, 0, 0, w, 3.25, 0.16, '#a9805f', 0.03).box(0, 0, 0.05, w - 0.24, 3.1, 0.14, p.c ?? '#e0bd9a', 0.03).ball(w / 2 - 0.3, 1.45, 0.18, 0.08, '#d9a63a').box(0, 0, 0.55, w - 0.2, 0.03, 0.8, '#8a6a52', 0.01);
      if (t) k.sign(t, 0, 2.5, 0.14, w - 0.4, 0.56);
      break;
    case 'window':
      k.box(0, 1.4, 0, w, 2.12, 0.14, '#fff', 0.03).paint(0, 2.46, 0.08, w - 0.2, 1.92, cityView(t === 'night')).box(0, 1.4, 0.1, 0.08, 2.1, 0.06, '#fff').box(0, 1.33, 0.14, w + 0.2, 0.1, 0.34, '#fff', 0.03);
      break;
    case 'seats':
      range(w / 0.92).forEach(i => { const x = -w / 2 + 0.42 + i * 0.94; k.box(x, 0.6, 0.1, 0.84, 0.18, 0.84, c, 0.08).box(x, 0.72, -0.3, 0.84, 0.86, 0.16, c, 0.08); });
      k.box(0, 0.5, 0, w - 0.2, 0.1, 0.12, '#6b7390'); for (const s of [-1, 1]) k.box(s * (w / 2 - 0.35), 0, 0, 0.1, 0.55, 0.7, '#6b7390');
      break;
    case 'plant':
      k.cyl(0, 0, 0, 0.34, 0.25, 0.6, '#e8a06a').cyl(0, 0.56, 0, 0.3, 0.3, 0.06, '#6b4a35');
      range(9).forEach(i => { const a = i * 2.4, tilt = 0.25 + (i % 3) * 0.24; k.add(new THREE.SphereGeometry(0.16, 10, 8), i % 2 ? '#4f9a68' : '#66b57e', [Math.sin(a) * tilt * 0.9, 1.15 + (i % 3) * 0.12, Math.cos(a) * tilt * 0.9], [Math.cos(a) * tilt, 0, -Math.sin(a) * tilt], [1, 3.6, 0.45]); });
      break;
    case 'clock':
      k.add(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 28), '#36456f', [0, 3.6, 0], [Math.PI / 2, 0, 0]).add(new THREE.CylinderGeometry(0.35, 0.35, 0.14, 28), '#fffdf5', [0, 3.6, 0.01], [Math.PI / 2, 0, 0]);
      k.box(0, 3.6, 0.1, 0.05, 0.25, 0.02, '#2a2540').add(new THREE.BoxGeometry(0.18, 0.05, 0.02), '#2a2540', [0.08, 3.56, 0.1], [0, 0, -0.5]);
      break;
    case 'bed':
      k.box(0, 0.35, 0, w, 0.25, 1.5, '#dfe5ee', 0.05).box(0, 0.55, 0, w - 0.08, 0.28, 1.42, '#fff', 0.1).box(0.45, 0.62, 0, w - 1, 0.26, 1.5, c, 0.1).box(-w / 2 + 0.45, 0.8, 0, 0.6, 0.18, 1, '#d9eef0', 0.08);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.cyl(sx * (w / 2 - 0.2), 0, sz * 0.6, 0.06, 0.06, 0.4, '#8fa0b8');
      break;
    case 'desk':
      k.box(0, 0.95, 0, w, 0.13, 1.2, '#e0ab7a', 0.04).box(0, 0, -0.05, w - 0.24, 0.96, 0.9, '#b9804f', 0.03);
      if (t) k.sign(t, 0, 0.55, 0.42, w * 0.6, 0.44, white).box(0, 1.08, 0.1, 0.5, 0.02, 0.7, '#fff').box(0.6, 1.08, 0.1, 0.5, 0.02, 0.7, '#fff').box(-0.7, 1.08, 0, 0.25, 0.3, 0.25, c, 0.04);
      else k.box(w / 2 - 0.65, 1.22, -0.1, 0.95, 0.62, 0.08, '#36456f', 0.03).box(w / 2 - 0.65, 1.27, -0.05, 0.83, 0.5, 0.02, '#8fd3e0', 0, 'lit').cyl(w / 2 - 0.65, 1.08, -0.12, 0.05, 0.16, 0.2, '#36456f').box(-0.5, 1.08, 0.15, 0.6, 0.08, 0.45, '#fff');
      break;
    case 'mirror':
      k.add(new THREE.CylinderGeometry(0.8, 0.8, 0.1, 32), '#d9a06d', [0, 2.55, -0.2], [Math.PI / 2, 0, 0]).add(new THREE.CylinderGeometry(0.7, 0.7, 0.12, 32), '#dff1f5', [0, 2.55, -0.19], [Math.PI / 2, 0, 0], undefined, 'lit');
      k.box(0, 1.35, 0.05, w, 0.12, 0.5, '#b9804f', 0.03); range(4).forEach(i => k.cyl(-0.55 + i * 0.36, 1.47, 0.05, 0.07, 0.09, 0.3, PACK[i]));
      k.cyl(0, 0, 1.3, 0.1, 0.42, 0.55, '#8fa0b8').box(0, 0.55, 1.3, 0.95, 0.22, 0.9, '#3a3546', 0.1).box(0, 0.7, 0.92, 0.9, 0.95, 0.2, '#3a3546', 0.1);
      break;
    case 'sofa':
      k.box(0, 0.12, 0, w, 0.5, 1.2, c, 0.12).box(0, 0.45, -0.45, w, 0.95, 0.4, c, 0.18); for (const s of [-1, 1]) k.box(s * (w / 2 - 0.05), 0.12, 0.05, 0.36, 0.86, 1.25, c, 0.16).box(s * (w - 0.6) / 4, 0.56, 0.12, (w - 0.5) / 2 - 0.04, 0.22, 0.9, '#fff', 0.1);
      break;
    case 'tree':
      k.cyl(0, 0, 0, 0.13, 0.2, 1.7, '#8a5f43').cyl(0, 0, 0, 0.6, 0.6, 0.06, '#b08a62'); ([[0, 2.75, 0, 0.85], [-0.55, 2.25, 0.1, 0.56], [0.55, 2.3, 0.05, 0.58], [0.1, 2.2, 0.45, 0.5]] as const).forEach(([x, y, dz, r], i) => k.ball(x, y, dz, r, ['#66b57e', '#5da673', '#4f9a68', '#79bd89'][i]));
      break;
    case 'house': case 'building': house(k, p.p, w, c, t); break;
    case 'koban':
      k.box(0, 0, 0, w, 3.2, 2.8, '#f4f6fa', 0.04).box(0, 3.1, 0.15, w + 0.3, 0.6, 3.2, '#36456f', 0.05).sign('交番 KOBAN', 0, 3.4, 1.77, w - 0.4, 0.5, { bg: '#36456f', fg: '#fff' }).ball(0, 3.9, 1.4, 0.22, '#e23b3b');
      k.box(0, 0, 1.4, 1.35, 2.5, 0.06, '#8fd3e0', 0, 'lit').box(0, 0, 1.45, 0.06, 2.5, 0.04, '#8fa0b8').box(-w / 2 + 0.6, 1.2, 1.4, 0.75, 1, 0.05, '#a8dcf0', 0, 'lit').sign('地図', w / 2 - 0.6, 1.7, 1.43, 0.75, 1);
      break;
    case 'phone':
      k.cyl(0, 0, 0, 0.09, 0.09, 1.2, '#7a4426').cyl(0, 0, 0, 0.32, 0.36, 0.08, '#7a4426').box(0, 1.18, 0, 0.95, 0.1, 0.75, '#b9804f', 0.04);
      k.box(0, 1.28, 0, 0.72, 0.24, 0.5, '#36456f', 0.08).box(0.08, 1.5, 0.12, 0.36, 0.04, 0.22, '#8fd3e0', 0, 'lit').box(0, 1.58, -0.14, 0.86, 0.13, 0.17, '#5a6ca8', 0.06); for (const s of [-1, 1]) k.box(s * 0.33, 1.48, -0.14, 0.2, 0.17, 0.2, '#5a6ca8', 0.05);
      break;
    case 'stairs':
      range(7).forEach(i => k.box(0, 0, 0.75 - i * 0.24, w - 0.3, 0.3 * (i + 1), 0.25, i % 2 ? '#c4cad8' : '#eef1f6'));
      for (const s of [-1, 1]) k.box(s * (w / 2 - 0.08), 0, 0, 0.14, 2.6, 1.8, '#8a90a8', 0.03);
      k.box(0, 2.6, 0, w, 0.7, 1.8, '#8a90a8', 0.05).sign(t || '階段', 0, 2.95, 0.92, w - 0.5, 0.5, { bg: '#36456f', fg: '#fff' });
      break;
    case 'elevator':
      k.box(0, 0, 0, w, 3.2, 0.3, '#8a90a8', 0.03).sign(t || 'エレベーター', 0, 2.9, 0.17, w - 0.2, 0.36, { bg: '#36456f', fg: '#fff' }); for (const s of [-1, 1]) k.box(s * (w / 4 - 0.04), 0, 0.12, w / 2 - 0.16, 2.55, 0.12, '#dfe5ee', 0.02);
      k.box(w / 2 + 0.2, 1.2, -0.02, 0.22, 0.45, 0.1, '#36456f').box(w / 2 + 0.2, 1.42, 0.04, 0.1, 0.1, 0.03, '#ffb347', 0, 'lit');
      break;
    case 'vending':
      k.box(0, 0, 0, w, 2.7, 0.95, p.c ?? '#d64545', 0.08).box(0, 1.2, 0.46, w - 0.2, 1.3, 0.06, '#e8f7ff', 0, 'lit').box(0, 0.35, 0.46, w - 0.5, 0.38, 0.06, '#2a2540', 0.02);
      range(12).forEach(i => k.cyl((i % 4 - 1.5) * 0.28, 1.28 + Math.floor(i / 4) * 0.4, 0.54, 0.075, 0.075, 0.28, PACK[(i * 5) % 6]));
      break;
    case 'bin':
      k.box(0, 0, 0, w - 0.1, 1.2, 0.95, c, 0.08).box(0, 1.16, 0, w, 0.2, 1.05, c, 0.07).box(0, 1.34, 0, w * 0.5, 0.05, 0.3, '#2a2540', 0.02).sign(t ?? '', 0, 0.65, 0.49, w - 0.3, 0.7);
      break;
    case 'boxes':
      k.box(0, 0, 0, w, 1.05, 1.1, '#c8935d', 0.03).box(0, 0.01, 0, 0.24, 1.06, 1.12, '#e2bb86').box(-0.1, 1.05, -0.05, w - 0.45, 0.85, 0.9, '#d6a46d', 0.03).box(-0.1, 1.06, -0.05, 0.2, 0.85, 0.92, '#ecca98');
      if (t) k.sign(t, -0.45, 0.5, 0.57, 0.55, 0.42, { bg: '#fffdf5', fg: '#7a4d2b' });
      break;
    case 'locker':
      k.box(0, 0, 0, w, 2.6, 0.8, '#8fa0b8', 0.05).sign(t ?? '', 0, 2.36, 0.42, w - 0.1, 0.4, { bg: p.c ?? '#36456f', fg: '#fff' });
      range(9).forEach(i => { const x = (i % 3 - 1) * (w - 0.1) / 3, y = 1.44 - Math.floor(i / 3) * 0.68; k.box(x, y, 0.4, (w - 0.1) / 3 - 0.07, 0.62, 0.07, '#e6ebf2', 0.03).ball(x + w / 6 - 0.17, y + 0.3, 0.46, 0.045, '#36456f'); });
      break;
    case 'river':
      k.box(0, -0.3, 0, w, 0.36, 2, '#6fc0dd'); range(w * 1.5).forEach(i => k.box(-w / 2 + 0.4 + i * 0.66, 0.05, -0.7 + (i % 4) * 0.42, 0.45, 0.025, 0.04, '#d8f3fb', 0, 'lit'));
      range(w / 0.6).forEach(i => k.box(-w / 2 + 0.1 + i * 0.6, 0, 1.12, 0.07, 0.95, 0.07, '#f4f6fa')); k.box(0, 0.93, 1.12, w, 0.09, 0.12, '#f4f6fa', 0.03).box(0, 0.5, 1.12, w, 0.05, 0.06, '#f4f6fa');
      break;
    case 'water':
      k.box(0, 0, 0, w, 1.7, 0.85, '#e6ebf2', 0.08).cyl(0, 1.7, 0, 0.34, 0.34, 0.6, '#8fd3e0').cyl(0, 2.28, 0, 0.12, 0.3, 0.12, '#6fb9ca').box(0, 0.95, 0.42, 0.62, 0.55, 0.05, '#36456f', 0.02).cyl(0, 0.97, 0.52, 0.09, 0.07, 0.2, '#fff').sign(t ?? 'お水', 0, 0.55, 0.44, w - 0.2, 0.42);
      break;
    case 'lamp':
      k.cyl(0, 0, 0, 0.06, 0.1, 3.9, '#56607f').box(0.35, 3.85, 0, 0.9, 0.08, 0.1, '#56607f', 0.03).box(0.65, 3.76, 0, 0.55, 0.1, 0.24, '#fff1c9', 0, 'lit');
      break;
  }
  return k.end();
}

function house(k: Kit, kind: 'house' | 'building', w: number, c: string, t?: string) {
  if (kind === 'house') {
    k.box(0, 0, 0, w, 3.6, 3, '#f7ead6', 0.03).box(0, 1.9, 1.55, w + 0.05, 0.12, 0.4, '#c9b79c', 0.02);
    for (const s of [-1, 1]) k.add(new THREE.BoxGeometry(w + 0.5, 0.16, 2), c, [0, 4.02, s * 0.85], [s * 0.5, 0, 0]);
    k.box(0, 3.55, 0, w, 0.5, 1.5, '#f7ead6');
    range(w / 1.3).forEach(i => { const x = -w / 2 + 0.65 + i * (w - 1.3) / Math.max(1, Math.floor(w / 1.3) - 1); k.box(x, 2.35, 1.5, 0.75, 0.8, 0.05, '#a8dcf0', 0, 'lit').box(x, 2.3, 1.55, 0.85, 0.08, 0.14, '#fff').box(x, 0, 1.5, 0.72, 1.65, 0.08, '#a9805f', 0.02).ball(x + 0.25, 0.8, 1.56, 0.05, '#ffcf70'); });
    if (t) k.sign(t, 0, 2.1, 1.78, 1.8, 0.4);
    return;
  }
  k.box(0, 0, 0, w, 4.2, 3.4, c, 0.05).box(0, 4.15, 0, w + 0.16, 0.18, 3.56, '#fff8ea', 0.03);
  range(w / 0.8).forEach(i => k.box(-w / 2 + 0.45 + i * (w - 0.9) / Math.max(1, Math.floor(w / 0.8) - 1), 2.05, 1.7, 0.5, 0.75, 0.04, '#d9f0f8', 0, 'lit'));
  // mái hiên sọc, cửa kính, tủ kính hai bên
  range(w / 0.35).forEach(i => k.add(new THREE.BoxGeometry(0.35, 0.05, 0.75), i % 2 ? '#fff' : c, [-w / 2 + 0.2 + i * 0.35, 1.82, 1.98], [0.35, 0, 0]));
  k.box(0, 0, 1.7, 1.2, 1.7, 0.05, '#e9f8fc', 0, 'lit').box(0, 0, 1.74, 0.05, 1.7, 0.04, '#8fa0b8');
  for (const s of [-1, 1]) if (w > 2.8) k.box(s * (w / 4 + 0.35), 0.4, 1.7, w / 2 - 1, 1.15, 0.05, '#fff0c2', 0, 'lit').box(s * (w / 4 + 0.35), 0, 1.95, w / 2 - 1, 0.3, 0.35, '#8a5f43', 0.03).box(s * (w / 4 + 0.35), 0.25, 1.95, w / 2 - 1.05, 0.2, 0.3, '#66b57e', 0.08);
  if (t) k.box(0, 3.05, 1.7, w - 0.3, 0.85, 0.12, '#fffdf5', 0.05).sign(t, 0, 3.47, 1.78, w - 0.5, 0.72);
}
