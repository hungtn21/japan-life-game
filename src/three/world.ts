import * as THREE from 'three';
import type { Place } from '../schema';
import { LOOKS, SPOT, type SpotInfo } from '../world';
import { Figure } from './figure';
import { dispose, Kit, range } from './kit';
import { drawProp } from './props';
import { home, konbini, type StoreState } from './shops';

/** Màu tường, sàn, đường kẻ sàn, dải trang trí; out: ngoài trời. */
type Theme = { wall: string; floor: string; tile: string; band?: string; out?: boolean };
const THEME: Record<Place['theme'], Theme> = {
  konbini: { wall: '#fff0d2', floor: '#eee6da', tile: '#d8cdbd', band: '#1c8c78' },
  supper: { wall: '#8d78a0', floor: '#b7ae72', tile: '#6f7049' },
  station: { wall: '#e7ebf2', floor: '#d3d8e2', tile: '#b9c0cd', band: '#2f6fb5' },
  platform: { wall: '', floor: '#cfd3db', tile: '#b7bcc7', out: true },
  street: { wall: '', floor: '#d5cfc6', tile: '#bdb6ac', out: true },
  office: { wall: '#e6f0e1', floor: '#ddd8ca', tile: '#c6c0b0', band: '#5b9a74' },
  clinic: { wall: '#e0f3f2', floor: '#dbe7e8', tile: '#c0d0d2', band: '#6cc0b8' },
  shop: { wall: '#fdf0dc', floor: '#e8ddd0', tile: '#d1c4b4', band: '#e05a7a' },
  diner: { wall: '#f8dfb9', floor: '#b98a64', tile: '#8f6543', band: '#b3392d' },
  salon: { wall: '#f6e6ec', floor: '#dfccc1', tile: '#c4aea2', band: '#7b6aa8' },
  room: { wall: '#f3e6d0', floor: '#cfc08f', tile: '#8f8558' },
  corridor: { wall: '#ece1d3', floor: '#c6bfbb', tile: '#aaa29e', band: '#a07a5c' },
  shelter: { wall: '#f2e5c9', floor: '#d6a36c', tile: '#a8703f', band: '#d9822b' },
};

export const wideOf = (p: Place) => (['konbini', 'supper'].includes(p.theme) ? 28 : p.width / 100);

/** Chỗ đứng và nhãn của từng vật bấm được; x tính theo đơn vị của dữ liệu màn. */
export function spotInfo(place: Place): Record<string, SpotInfo> {
  if (place.theme === 'konbini') return SPOT;
  const g: Record<string, SpotInfo> = {};
  for (const p of place.props) if (p.id) g[p.id] = { stand: p.stand ?? p.x, label: p.label! };
  for (const n of place.npcs) if (n.id) g[n.id] = { stand: n.x + (n.right ? 135 : -135), label: n.label! };
  return g;
}

export type SpotObj = { obj: THREE.Object3D; box: THREE.Box3; tag: THREE.Vector3 };
export type Extras = StoreState & { prop?: 'hot' | 'cold' | 'other' };

function outdoors(k: Kit, w: number, th: Theme, platform: boolean) {
  const from = -14, to = w + 14, len = to - from, mid = (from + to) / 2;
  // dãy nhà xa phía sau
  range(len / 1.7).forEach(i => {
    const x = from + i * 1.7, h = 3 + ((i * 67) % 45) / 10, z = -9 - (i % 3) * 2;
    k.box(x, -0.5, z, 1.5, h, 1.5, i % 2 ? '#b4d2e4' : '#c9e0ec');
    range(6).forEach(j => k.box(x - 0.42 + (j % 3) * 0.42, h - 1.2 - Math.floor(j / 3) * 0.6, z + 0.76, 0.22, 0.3, 0.02, '#eaf6fb', 0, 'lit'));
  });
  range(len / 5).forEach(i => { const x = from + i * 5, y = 7.5 + (i % 3) * 0.9; k.ball(x, y, -13, 1, '#fff', [1.7, 0.5, 0.6]).ball(x + 1.1, y + 0.3, -13, 0.8, '#fff', [1.3, 0.7, 0.6]); });
  if (platform) {
    k.box(mid, -1.4, -6, len, 0.4, 11, '#8b8f86'); for (const z of [-2, -0.7]) k.box(mid, -1, z, len, 0.12, 0.1, '#5b5f6e');
    k.box(mid, -1.4, 7.6, len, 1.39, 14, th.floor).box(mid, -0.02, 0.75, len, 0.04, 0.3, '#fff').box(mid, -0.01, 1.35, len, 0.05, 0.45, '#f2c230');
    range(w / 5.5 + 1).forEach(i => k.cyl(1 + i * 5.5, 0, 0.75, 0.13, 0.13, 5.2, '#6b7390'));
    k.box(mid, 5.1, 0.75, len, 0.25, 0.3, '#6b7390').box(mid, 5.3, 1.6, len, 0.1, 2.4, '#c7d0dd');
  } else {
    k.box(mid, -0.5, -7, len, 0.45, 15, '#a5cf98').box(mid, -0.3, 3.7, len, 0.29, 7, th.floor).box(mid, -0.3, 7.3, len, 0.36, 0.25, '#f2efe8', 0.04).box(mid, -0.4, 13, len, 0.3, 11.5, '#737787');
    range(len / 3).forEach(i => k.box(from + i * 3, -0.1, 9.6, 1.6, 0.02, 0.16, '#fff'));
    range(len / 2.4).forEach(i => k.ball(from + i * 2.4, 0.2, -2.6, 0.75, i % 2 ? '#7dbb84' : '#8fc995', [1.3, 0.8, 0.8]));
  }
}

function indoors(k: Kit, w: number, th: Theme) {
  k.box(w / 2, -0.4, 7, w + 0.6, 0.4, 14.2, th.floor).box(w / 2, 0, -0.15, w + 0.6, 5.2, 0.3, th.wall).box(w / 2, 5.2, -0.15, w + 0.7, 0.16, 0.42, '#fffaf0');
  k.box(w / 2, 0, 0.03, w, 0.22, 0.1, '#8b6b58').box(w / 2, 0.22, 0.01, w, 0.9, 0.04, '#ffffff', 0, 'glass');
  if (th.band) k.box(w / 2, 4.55, 0.02, w, 0.2, 0.06, th.band).box(w / 2, 4.42, 0.02, w, 0.06, 0.05, '#fff');
  // tường bên chỉ có một mặt để camera nhìn xuyên từ ngoài vào
  k.add(new THREE.PlaneGeometry(14, 5.2), th.wall, [-0.02, 2.6, 7], [0, Math.PI / 2, 0]).add(new THREE.PlaneGeometry(14, 5.2), th.wall, [w + 0.02, 2.6, 7], [0, -Math.PI / 2, 0]);
}

export class World {
  root = new THREE.Group();
  spots = new Map<string, SpotObj>();
  people = new Map<string, Figure>();
  steam: THREE.Mesh[] = [];
  sky: string;

  constructor(place: Place, x: Extras) {
    const th = THEME[place.theme], w = wideOf(place), k = new Kit();
    this.sky = th.out ? '#a8dcf0' : place.theme === 'konbini' || place.theme === 'supper' ? '#232850' : '#f3e2cf';
    if (th.out) outdoors(k, w, th, place.theme === 'platform'); else indoors(k, w, th);
    const lines = place.theme === 'street' ? 7 : 13.8;
    range(w / 1.2 + 1).forEach(i => k.box(i * 1.2, 0, lines / 2 + 0.3, 0.025, 0.006, lines, th.tile));
    range(lines / 1.2).forEach(i => k.box(w / 2, 0, 0.9 + i * 1.2, w, 0.006, 0.025, th.tile));
    this.root.add(k.end());

    if (place.theme === 'konbini') {
      for (const [id, g] of konbini(x)) this.put(g, id);
      this.person('', LOOKS.clerkA, 20.6, 1.4, -0.3, 'regA'); this.person('店員', LOOKS.clerkB, 23.7, 1.4, -0.45, 'regB');
      if (x.queue) { this.person('', LOOKS.student, 20.3, 3.8, Math.PI); this.person('後ろの人', LOOKS.grandma, 16.8, 4.2, 0.9).root.scale.setScalar(0.9); }
    } else if (place.theme === 'supper') {
      this.root.add(home(x.prop));
      if (x.prop === 'hot') this.steam = range(3).map(i => {
        const m = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 0.6, depthWrite: false }));
        m.position.set(13.9 + i * 0.3, 1.3, 5.4); this.root.add(m); return m;
      });
    }
    for (const p of place.props) this.put(drawProp(p, !!th.out), p.id);
    for (const n of place.npcs) this.person(n.name, LOOKS[n.look], n.x / 100, n.behind ? 1.4 : 3, n.right ? 0.7 : -0.5, n.id);
  }

  private person(name: string, look: (typeof LOOKS)['player'], x: number, z: number, face: number, id?: string) {
    const f = new Figure(look);
    f.root.position.set(x, 0, z); f.root.rotation.y = f.face = face;
    this.people.set(name || `#${this.people.size}`, f);
    this.put(f.root, id);
    return f;
  }
  private put(obj: THREE.Object3D, id?: string) {
    this.root.add(obj);
    if (!id) return;
    const box = new THREE.Box3().setFromObject(obj);
    this.spots.set(id, { obj, box: box.clone().expandByScalar(0.1), tag: new THREE.Vector3((box.min.x + box.max.x) / 2, box.max.y + 0.25, (box.min.z + box.max.z) / 2) });
  }
  tick(t: number, still: boolean) {
    if (!still) this.steam.forEach((m, i) => { const a = (t / 2.4 + i / 3) % 1; m.position.y = 1.35 + a * 1.1; m.scale.setScalar(0.6 + a); (m.material as THREE.MeshBasicMaterial).opacity = 0.6 * Math.sin(a * Math.PI); });
  }
  dispose() { this.root.removeFromParent(); dispose(this.root); }
}
