import * as THREE from 'three';
import { bound, posX, type StageProps } from '../Stage';
import { LOOKS, PLACE_CAM } from '../world';
import { Figure } from './figure';
import { dispose, MAT } from './kit';
import { spotInfo, wideOf, World, type Extras } from './world';

export type Overlay = { tags: () => NodeListOf<HTMLElement>; bubble: () => HTMLElement; onNear: (s?: string) => void; onOff: (s: string) => void };

/** Lối đi của người chơi theo chiều sâu; HOME_Z là chỗ đứng khi nói chuyện. */
const LANE = [3.9, 6.6] as const, HOME_Z = 4.1;
const SPEED = 5.6, REACH = 0.95, FOV = 30, PITCH = 0.3;
const KEYS: Record<string, [number, number]> = { arrowleft: [-1, 0], a: [-1, 0], arrowright: [1, 0], d: [1, 0], arrowup: [0, -1], w: [0, -1], arrowdown: [0, 1], s: [0, 1] };
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** Vòng lặp vẽ, camera, di chuyển và bấm chọn. React chỉ đưa props vào và nhận nhãn ra. */
export class View {
  private gl: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private cam = new THREE.PerspectiveCamera(FOV, 1, 0.5, 80);
  private sun = new THREE.DirectionalLight('#fff3de', 2.3);
  private world?: World;
  private me?: Figure; private carrying = false;
  private ring = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.56, 32), new THREE.MeshBasicMaterial({ color: '#ffb347', transparent: true, depthWrite: false }));
  private pos = new THREE.Vector2(); private to = new THREE.Vector2();
  private then?: string; private keys = new Set<string>(); private bg = '';
  private focus = 0; private height = 0; private yaw = 0; private spin = 0; private tilt = 0;
  private near?: string; private off = '|'; private hover?: string;
  private drag?: { x: number; y: number; moved: boolean };
  private raf = 0; private last = performance.now(); private size = '';
  private still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  private stop = new AbortController();

  constructor(private el: HTMLCanvasElement, private props: () => StageProps, private ui: Overlay) {
    this.gl = new THREE.WebGLRenderer({ canvas: el, antialias: true });
    this.gl.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.gl.shadowMap.enabled = true;
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048); this.sun.shadow.normalBias = 0.04;
    Object.assign(this.sun.shadow.camera, { left: -12, right: 12, top: 10, bottom: -10, near: 1, far: 45 });
    this.ring.rotation.x = -Math.PI / 2;
    this.scene.add(new THREE.HemisphereLight('#ffffff', '#d9c3b4', 2.1), this.sun, this.sun.target, this.ring);
    const on = { signal: this.stop.signal };
    el.addEventListener('pointerdown', e => { this.drag = { x: e.clientX, y: e.clientY, moved: false }; el.setPointerCapture(e.pointerId); }, on);
    el.addEventListener('pointermove', e => this.move(e), on);
    el.addEventListener('pointerup', e => { const d = this.drag; this.drag = undefined; if (d && !d.moved) this.tap(e); }, on);
    el.addEventListener('pointercancel', () => { this.drag = undefined; }, on);
    this.raf = requestAnimationFrame(this.loop);
  }

  setWorld(x: Extras) {
    const p = this.props(), carrying = p.place.theme === 'konbini' && x.basket.length > 0 && !x.goods;
    this.world?.dispose();
    this.world = new World(p.place, x);
    this.scene.add(this.world.root);
    this.scene.background = new THREE.Color(this.world.sky);
    this.scene.fog = new THREE.Fog(this.world.sky, 26, 50);
    if (this.me && this.carrying === carrying) return;
    const old = this.me;
    this.me = new Figure(LOOKS.player, carrying); this.carrying = carrying;
    this.me.face = old?.face ?? 0.6; this.me.root.rotation.y = this.me.face;
    if (old) { old.root.removeFromParent(); dispose(old.root); }
    this.scene.add(this.me.root);
  }

  enter() {
    const p = this.props(), x = posX(p) / 100;
    this.then = undefined; this.keys.clear();
    if (this.bg !== p.bg) { this.bg = p.bg; this.pos.set(x, HOME_Z); this.to.copy(this.pos); this.height = 0; this.spin = this.tilt = 0; if (this.me) this.me.face = 0.6; }
    else if (!p.free) this.to.set(x, HOME_Z);
    else this.to.copy(this.pos);
  }

  go(spot: string) {
    const at = spotInfo(this.props().place)[spot];
    if (!at) return;
    this.keys.clear(); this.to.set(at.stand / 100, HOME_Z); this.then = spot;
  }

  press(key: string, repeat: boolean) {
    const k = key.toLowerCase();
    if (KEYS[k]) { this.keys.add(k); return true; }
    if (k !== 'e' || !this.near || repeat) return false;
    this.keys.clear(); this.to.copy(this.pos); this.props().onSpot?.(this.near);
    return true;
  }
  release(key?: string) {
    if (key && !this.keys.delete(key.toLowerCase())) return;
    if (!key) this.keys.clear();
    if (!this.keys.size && !this.then) this.to.copy(this.pos);
  }

  private ray(e: PointerEvent) {
    const r = new THREE.Raycaster(), b = this.el.getBoundingClientRect();
    r.setFromCamera(new THREE.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2), this.cam);
    const floor = r.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), new THREE.Vector3()) ?? undefined;
    let best = floor ? floor.distanceTo(r.ray.origin) + 0.4 : Infinity, spot: string | undefined;
    for (const id of this.props().spots ?? []) {
      const s = this.world?.spots.get(id), hit = s && r.ray.intersectBox(s.box, new THREE.Vector3());
      const d = hit ? hit.distanceTo(r.ray.origin) : Infinity;
      if (d < best) { best = d; spot = id; }
    }
    return { floor, spot };
  }
  private tap(e: PointerEvent) {
    const p = this.props(), { floor, spot } = this.ray(e);
    if (spot) return this.go(spot);
    if (!p.free || p.paused || !floor) return;
    this.then = undefined;
    this.to.set(bound(p, floor.x * 100) / 100, clamp(floor.z, ...LANE));
  }
  private move(e: PointerEvent) {
    const d = this.drag;
    if (!d) { this.hover = this.ray(e).spot; this.el.style.cursor = this.hover ? 'pointer' : ''; return; }
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.moved && Math.hypot(dx, dy) < 8) return;
    this.spin = clamp(this.spin - dx * 0.004, -0.6, 0.6); this.tilt = clamp(this.tilt + dy * 0.002, -0.16, 0.3);
    this.drag = { x: e.clientX, y: e.clientY, moved: true };
  }

  private loop = (now: number) => {
    this.raf = requestAnimationFrame(this.loop);
    const p = this.props(), dt = Math.min(0.05, (now - this.last) / 1000), t = now / 1000, { world, me } = this;
    this.last = now;
    if (!world || !me) return;
    // di chuyển
    if (p.free && !p.paused && this.keys.size) {
      const v = [...this.keys].reduce((a, k) => [a[0] + KEYS[k][0], a[1] + KEYS[k][1]], [0, 0]);
      this.then = undefined;
      this.to.set(bound(p, (this.pos.x + v[0] * 0.6) * 100) / 100, clamp(this.pos.y + v[1] * 0.6, ...LANE));
    }
    const step = this.to.clone().sub(this.pos), far = step.length(), moving = far > 0.002;
    if (moving) { me.face = Math.atan2(step.x, step.y); this.pos.add(step.multiplyScalar(Math.min(1, (SPEED * dt) / far))); }
    else if (this.then) { const s = this.then; this.then = undefined; p.onSpot?.(s); }
    const talker = p.speaking ? world.people.get(p.speaking) : undefined;
    if (!moving && !p.free) me.face = talker ? Math.atan2(talker.root.position.x - this.pos.x, talker.root.position.z - this.pos.y) : 0.9;
    me.root.position.set(this.pos.x, 0, this.pos.y);
    me.tick(t, dt, { moving, still: this.still });
    world.people.forEach(f => {
      if (f === talker) f.face = Math.atan2(this.pos.x - f.root.position.x, this.pos.y - f.root.position.z);
      f.tick(t, dt, { talking: f === talker, still: this.still });
    });
    world.tick(t, this.still);
    this.camera(p, dt, moving);
    this.mark(p, t);
    this.labels(p, talker);
    this.gl.render(this.scene, this.cam);
  };

  private camera(p: StageProps, dt: number, moving: boolean) {
    const w = innerWidth, h = innerHeight, tall = h > w, open = p.free && !p.paused;
    if (this.size !== `${w}x${h}`) { this.size = `${w}x${h}`; this.gl.setSize(w, h, false); }
    // phần màn hình không bị khung thoại che, và chiều cao cảnh muốn thấy trong phần đó
    const part = open ? (tall ? 0.72 : 0.86) : tall ? 0.5 : 0.56, wantH = (open ? 6.6 : 5.4) / part;
    const first = this.height === 0, k = first || this.still ? 1 : 1 - Math.exp(-dt * 4);
    this.height += (wantH - this.height) * k;
    const halfW = (this.height * w) / h / 2, wide = wideOf(p.place), side = Math.min(halfW - 0.6, wide / 2);
    const x = p.free || this.then ? this.pos.x : typeof p.at === 'number' ? p.at / 100 + 1.05 : PLACE_CAM[p.at] / 100;
    const want = clamp(x, side, wide - side);
    this.focus += (want - this.focus) * k;
    if (moving) this.spin *= Math.exp(-dt * 1.5);
    // lúc nói chuyện, camera nghiêng sang bên để thấy chiều sâu
    this.yaw += ((open ? 0 : 0.26) - this.yaw) * k;
    const yaw = this.yaw + this.spin, pitch = PITCH + this.tilt, dist = this.height / 2 / Math.tan((FOV * Math.PI) / 360);
    const cx = this.focus, cy = 1.95, cz = 2.6;
    this.cam.position.set(cx + Math.sin(yaw) * Math.cos(pitch) * dist, cy + Math.sin(pitch) * dist, cz + Math.cos(yaw) * Math.cos(pitch) * dist);
    this.cam.lookAt(cx, cy, cz);
    this.cam.aspect = w / h;
    this.cam.setViewOffset(w, h, 0, h * ((1 - part) / 2 - (open ? 0.02 : 0.05)), w, h);
    this.cam.updateMatrixWorld();
    const fog = this.scene.fog as THREE.Fog; fog.near = dist + 8; fog.far = dist + 34;
    this.sun.position.set(cx - 7, 15, 13); this.sun.target.position.set(cx, 0, 2);
  }

  /** Làm sáng vật bấm được, vật đang đứng gần sáng hơn. */
  private mark(p: StageProps, t: number) {
    const spots = p.spots ?? [], info = spotInfo(p.place);
    const dist = (s: string) => Math.abs((info[s]?.stand ?? 1e6) / 100 - this.pos.x);
    const near = p.free ? spots.filter(s => dist(s) < REACH).sort((a, b) => dist(a) - dist(b))[0] : undefined;
    if (near !== this.near) { this.near = near; this.ui.onNear(near); }
    MAT.spot.emissiveIntensity = this.still ? 0.12 : 0.1 + Math.sin(t * 3.2) * 0.08;
    this.world!.spots.forEach(({ obj }, id) => {
      const mat = id === near || id === this.hover ? MAT.near : spots.includes(id) ? MAT.spot : MAT.solid;
      obj.traverse(o => { if (o instanceof THREE.Mesh && [MAT.solid, MAT.spot, MAT.near].includes(o.material)) o.material = mat; });
    });
    const far = this.to.distanceTo(this.pos) > 0.15 && !!p.free;
    this.ring.visible = far;
    if (far) { this.ring.position.set(this.to.x, 0.03, this.to.y); this.ring.scale.setScalar(1 + Math.sin(t * 8) * 0.08); }
  }

  /** Đặt nhãn và bong bóng nói (HTML) đè lên đúng chỗ trong cảnh. */
  private labels(p: StageProps, talker?: Figure) {
    const w = innerWidth, h = innerHeight, v = new THREE.Vector3(), left: string[] = [], right: string[] = [];
    const put = (el: HTMLElement, x: number, y: number) => { el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`; };
    const placed: [number, number, number][] = [];
    this.ui.tags().forEach(el => {
      const id = el.dataset.spot!, s = this.world!.spots.get(id);
      if (!s) { el.hidden = true; return; }
      v.copy(s.tag);
      if (id === this.near) v.y = Math.max(v.y, 4.2); // kẻo nhãn che mặt người chơi
      v.project(this.cam);
      const x = ((v.x + 1) / 2) * w, half = el.offsetWidth / 2;
      if (x < 24) left.push(id); else if (x > w - 24) right.push(id);
      el.hidden = !!p.paused || x < 24 || x > w - 24;
      if (el.hidden) return;
      const cx = clamp(x, half + 6, w - half - 6);
      // chừa chỗ cho các nút lối tắt ở hai mép màn hình
      const side = this.off.split('|')[cx > w / 2 ? 1 : 0], edge = Math.min(cx, w - cx) - half < 230 && side ? side.split(',').length * 46 + 14 : 0;
      let y = Math.max(108 + edge, ((1 - v.y) / 2) * h);
      // hai nhãn đè nhau thì đẩy nhãn sau xuống
      for (const [px, py, ph] of placed) if (Math.abs(px - cx) < half + ph + 4 && Math.abs(py - y) < 38) y = py + 40;
      placed.push([cx, y, half]);
      put(el, cx, y);
    });
    const off = p.paused ? '|' : `${left}|${right}`;
    if (off !== this.off) { this.off = off; this.ui.onOff(off); }
    const b = this.ui.bubble();
    b.hidden = !talker;
    if (talker) { v.copy(talker.root.position).setY(3.45 * talker.root.scale.y).project(this.cam); put(b, ((v.x + 1) / 2) * w, Math.max(110, ((1 - v.y) / 2) * h)); }
  }

  dispose() {
    cancelAnimationFrame(this.raf); this.stop.abort();
    this.world?.dispose(); if (this.me) dispose(this.me.root);
    this.ring.geometry.dispose(); this.ring.material.dispose(); this.sun.dispose();
    this.gl.dispose(); this.gl.forceContextLoss();
  }
}
