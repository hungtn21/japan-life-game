import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/** Vật liệu dùng chung: màu nằm ở đỉnh nên cả vật gộp được thành một mesh. */
export const MAT = {
  solid: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72 }),
  /** Vật bấm được và vật đang đứng gần, Stage cho nhấp nháy bằng emissiveIntensity. */
  spot: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, emissive: '#ffb347', emissiveIntensity: 0.1 }),
  near: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, emissive: '#ff8a3c', emissiveIntensity: 0.15 }),
  lit: new THREE.MeshBasicMaterial({ vertexColors: true }),
  glass: new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, opacity: 0.24, roughness: 0.1, depthWrite: false }),
};
type Layer = 'solid' | 'lit' | 'glass';
const SHARED = new Set<THREE.Material>(Object.values(MAT));

const FONT = '"Zen Maru Gothic", "Be Vietnam Pro", Meiryo, sans-serif';
type Ctx = CanvasRenderingContext2D;
type Vec = [number, number, number];

/** Ghép các khối đơn giản thành một vật. Đơn vị: 1 = 100 đơn vị x trong dữ liệu màn; y = 0 là sàn; z dương hướng về người xem. */
export class Kit {
  group = new THREE.Group();
  private parts: Record<Layer, THREE.BufferGeometry[]> = { solid: [], lit: [], glass: [] };
  constructor(x = 0, z = 0) { this.group.position.set(x, 0, z); }

  add(geo: THREE.BufferGeometry, c: string, at: Vec, rot: Vec = [0, 0, 0], scale: Vec = [1, 1, 1], layer: Layer = 'solid') {
    const g = geo.index ? geo.toNonIndexed() : geo;
    if (g !== geo) geo.dispose();
    g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...at), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), new THREE.Vector3(...scale)));
    g.deleteAttribute('uv');
    const { r, g: gr, b } = new THREE.Color(c), n = g.attributes.position.count, colors = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) colors.set([r, gr, b], i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    this.parts[layer].push(g);
    return this;
  }
  /** Hộp: tâm x, đáy y, tâm z. */
  box(x: number, y: number, z: number, w: number, h: number, d: number, c: string, r = 0, layer: Layer = 'solid') {
    const geo = r ? new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01)) : new THREE.BoxGeometry(w, h, d);
    return this.add(geo, c, [x, y + h / 2, z], undefined, undefined, layer);
  }
  cyl(x: number, y: number, z: number, top: number, bottom: number, h: number, c: string, layer: Layer = 'solid') {
    return this.add(new THREE.CylinderGeometry(top, bottom, h, 20), c, [x, y + h / 2, z], undefined, undefined, layer);
  }
  ball(x: number, y: number, z: number, r: number, c: string, scale: Vec = [1, 1, 1]) {
    return this.add(new THREE.SphereGeometry(r, 20, 14), c, [x, y, z], undefined, scale);
  }
  /** Mặt phẳng vẽ bằng canvas, quay về phía người xem (flat: nằm trên sàn). */
  paint(x: number, y: number, z: number, w: number, h: number, draw: (g: Ctx, w: number, h: number) => void, opt: { flat?: boolean; font?: string } = {}) {
    const res = Math.min(160, 1024 / Math.max(w, h)), canvas = document.createElement('canvas');
    canvas.width = Math.ceil(w * res); canvas.height = Math.ceil(h * res);
    const g = canvas.getContext('2d')!, tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const run = () => { g.clearRect(0, 0, canvas.width, canvas.height); draw(g, canvas.width, canvas.height); tex.needsUpdate = true; };
    run();
    // phông tải sau thì vẽ lại, kẻo chữ Nhật hiện bằng phông thay thế
    if (opt.font) document.fonts.load(`700 40px "Zen Maru Gothic"`, opt.font).then(run, () => {});
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
    mesh.position.set(x, y, z);
    if (opt.flat) mesh.rotation.x = -Math.PI / 2;
    this.group.add(mesh);
    return this;
  }
  /** Biển chữ nhiều dòng, tự co cho vừa khung. */
  sign(text: string, x: number, y: number, z: number, w: number, h: number, { bg = '#fffdf5', fg = '#2a2540', top, flat }: { bg?: string; fg?: string; top?: string; flat?: boolean } = {}) {
    return this.paint(x, y, z, w, h, (g, cw, ch) => {
      const pad = Math.min(cw, ch) * 0.08, bar = top ? ch * 0.09 : 0, lines = text.split('\n');
      g.fillStyle = bg; g.beginPath(); g.roundRect(0, 0, cw, ch, pad); g.fill();
      if (top) { g.fillStyle = top; g.fillRect(0, 0, cw, bar); }
      g.font = `700 100px ${FONT}`;
      const widest = Math.max(1, ...lines.map(l => g.measureText(l).width));
      const size = Math.min(((cw - pad * 2.4) / widest) * 100, (ch - bar - pad) / lines.length / 1.25);
      g.font = `700 ${size}px ${FONT}`; g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
      lines.forEach((l, i) => g.fillText(l, cw / 2, bar + (ch - bar) / 2 + (i - (lines.length - 1) / 2) * size * 1.25));
    }, { flat, font: text });
  }
  end() {
    for (const layer of ['solid', 'lit', 'glass'] as const) {
      const list = this.parts[layer];
      if (!list.length) continue;
      const mesh = new THREE.Mesh(mergeGeometries(list), MAT[layer]);
      list.forEach(g => g.dispose());
      mesh.castShadow = mesh.receiveShadow = layer === 'solid';
      this.group.add(mesh);
    }
    return this.group;
  }
}

export const range = (n: number) => Array.from({ length: Math.max(0, Math.floor(n)) }, (_, i) => i);

/** Trời đêm hoặc trời ngày nhìn qua cửa sổ. */
export const cityView = (night: boolean) => (g: Ctx, w: number, h: number) => {
  const sky = g.createLinearGradient(0, 0, 0, h);
  (night ? ['#141a3d', '#34336b', '#8a5583'] : ['#8fd0f0', '#bfe6f5', '#eefaff']).forEach((c, i) => sky.addColorStop(i / 2, c));
  g.fillStyle = sky; g.fillRect(0, 0, w, h);
  const step = h / 3.2;
  for (let i = 0; i * step < w; i++) {
    const bh = h * (0.3 + ((i * 53) % 40) / 100);
    g.fillStyle = night ? (i % 2 ? '#22274f' : '#2a2f5c') : i % 2 ? '#a9cfe0' : '#bcdce8';
    g.fillRect(i * step, h - bh, step * 0.9, bh);
    g.fillStyle = night ? '#ffd27a' : '#e4f3f9';
    for (let j = 0; j < 8; j++) if ((i * 3 + j * 5) % 3) g.fillRect(i * step + step * (0.16 + (j % 2) * 0.38), h - bh + step * (0.15 + Math.floor(j / 2) * 0.34), step * 0.2, step * 0.18);
  }
  if (!night) { g.fillStyle = '#83b98a'; g.beginPath(); g.ellipse(w * 0.3, h, w * 0.45, h * 0.18, 0, 0, 7); g.ellipse(w * 0.8, h, w * 0.4, h * 0.24, 0, 0, 7); g.fill(); }
};

export function dispose(root: THREE.Object3D) {
  root.traverse(o => {
    if (!(o instanceof THREE.Mesh)) return;
    o.geometry.dispose();
    const m = o.material as THREE.MeshBasicMaterial;
    if (!SHARED.has(m)) { m.map?.dispose(); m.dispose(); }
  });
}
