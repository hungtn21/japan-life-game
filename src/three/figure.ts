import * as THREE from 'three';
import type { Look } from '../world';
import { Kit } from './kit';

/** Nhân vật cao khoảng 3.3, gốc ở giữa hai chân, mặt quay về +z. */
export class Figure {
  root = new THREE.Group();
  /** Hướng mặt mong muốn (radian quanh trục y). */
  face = 0;
  private body: THREE.Group; private mouth: THREE.Group; private smile: THREE.Group; private eyes: THREE.Group;
  private legs: THREE.Group[]; private arms: THREE.Group[];
  private phase = Math.random() * 6;

  constructor(private k: Look, private basket = false) {
    this.legs = [-1, 1].map(s => {
      const l = new Kit();
      l.add(new THREE.CapsuleGeometry(0.155, 0.68, 4, 12), k.leg, [0, -0.5, 0]).box(0, -1.05, 0.07, 0.32, 0.22, 0.48, '#2a2540', 0.1);
      const g = l.end(); g.position.set(s * 0.19, 1.05, 0);
      return g;
    });
    this.arms = [-1, 1].map(s => {
      const a = new Kit();
      a.add(new THREE.CapsuleGeometry(0.135, 0.52, 4, 12), k.top, [0, -0.32, 0]).ball(0, -0.74, 0, 0.14, k.skin);
      if (basket && s > 0) {
        a.box(0, -1.4, 0.05, 0.75, 0.42, 0.5, '#2bab93', 0.06).box(0, -1.05, 0.05, 0.8, 0.07, 0.55, '#1d8573');
        a.add(new THREE.TorusGeometry(0.3, 0.03, 8, 16, Math.PI), '#1d6f61', [0, -1.02, 0.05]);
      }
      const g = a.end(); g.position.set(s * 0.41, 1.98, 0);
      return g;
    });
    const eyes = new Kit(), mouth = new Kit();
    for (const s of [-1, 1]) eyes.ball(s * 0.2, 0, 0, 0.068, '#2a2036', [0.85, 1.45, 0.5]).ball(s * 0.2 + 0.022, 0.035, 0.034, 0.02, '#fff');
    this.eyes = eyes.end(); this.eyes.position.set(0, 2.6, 0.535);
    mouth.ball(0, 0, 0, 0.07, '#8f3a3a', [1, 0.9, 0.4]);
    this.mouth = mouth.end(); this.mouth.position.set(0, 2.37, 0.515);

    this.smile = new Kit().add(new THREE.TorusGeometry(0.085, 0.017, 6, 14, Math.PI), '#8f3a3a', [0, 2.43, 0.525], [0, 0, Math.PI]).end();

    this.body = this.torso();
    this.body.add(this.eyes, this.mouth, this.smile, ...this.arms);
    this.root.add(this.body, ...this.legs);
  }

  private torso() {
    const { k } = this, b = new Kit(), hem = k.coat ? 0.55 : 0.95;
    b.cyl(0, hem, 0, 0.32, k.coat ? 0.46 : 0.41, 1.95 - hem, k.top).ball(0, 1.95, 0, 0.32, k.top, [1.12, 0.62, 0.95]);
    b.cyl(0, hem, 0, k.coat ? 0.465 : 0.415, k.coat ? 0.47 : 0.42, 0.09, k.topDark).cyl(0, 2, 0, 0.15, 0.16, 0.2, k.skin);
    if (k.uniform) b.cyl(0, 1.32, 0, 0.392, 0.4, 0.1, '#ffb347').box(0.17, 1.62, 0.35, 0.18, 0.12, 0.03, '#fff8ea').box(0, 1.98, 0.27, 0.24, 0.12, 0.06, '#fff');
    if (k.coat) b.box(0, 1.55, 0.31, 0.2, 0.5, 0.1, '#6f9fd0').box(0, 0.6, 0.44, 0.03, 0.95, 0.04, '#c9d2de');
    if (k.scarf) b.add(new THREE.TorusGeometry(0.27, 0.12, 10, 20), k.scarf, [0, 2.07, 0], [Math.PI / 2, 0, 0]).box(-0.2, 1.5, 0.36, 0.2, 0.5, 0.08, '#eeb552', 0.04).box(0, 1.15, -0.42, 0.52, 0.72, 0.28, '#7b5aa8', 0.12).box(0, 1.2, -0.56, 0.36, 0.3, 0.1, '#ffcf70', 0.05);
    // đầu, tai, má, tóc
    b.ball(0, 2.62, 0, 0.56, k.skin, [1, 0.97, 0.96]);
    for (const s of [-1, 1]) b.ball(s * 0.55, 2.56, 0, 0.1, k.skin).ball(s * 0.33, 2.46, 0.43, 0.075, '#f29a86', [1, 0.6, 0.35]).box(s * 0.2, 2.76, 0.505, 0.15, 0.03, 0.04, k.hair);
    b.add(new THREE.SphereGeometry(0.61, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.56), k.hair, [0, 2.63, -0.02], [-0.55, 0, 0]);
    if (k.long) b.ball(0, 2.25, -0.3, 0.42, k.hair, [1.18, 1.35, 0.62]);
    if (k.hat) {
      b.add(new THREE.SphereGeometry(0.64, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.42), k.hat, [0, 2.7, -0.02], [-0.12, 0, 0]);
      b.add(new THREE.CylinderGeometry(0.36, 0.4, 0.05, 20, 1, false, -Math.PI / 2, Math.PI), k.topDark, [0, 2.9, 0.42], [0.12, 0, 0]);
    } else for (const [x, r] of [[-0.32, 0.2], [-0.06, 0.23], [0.24, 0.21]]) b.ball(x, 2.97, 0.38, r, k.hair, [1.1, 0.6, 0.62]);
    return b.end();
  }

  /** still: người dùng yêu cầu giảm chuyển động. */
  tick(t: number, dt: number, { moving = false, talking = false, still = false } = {}) {
    const p = t + this.phase, swing = moving ? Math.sin(t * 10.5) * 0.62 : 0;
    let turn = this.face - this.root.rotation.y;
    turn = Math.atan2(Math.sin(turn), Math.cos(turn));
    this.root.rotation.y += turn * (1 - Math.exp(-dt * 12));
    this.root.position.y = moving && !still ? Math.abs(Math.sin(t * 10.5)) * 0.07 : 0;
    this.legs[0].rotation.x = swing; this.legs[1].rotation.x = -swing;
    const wave = talking && !still ? Math.sin(p * 6) * 0.14 - 0.75 : 0;
    this.arms[0].rotation.set(-swing * 0.8, 0, -0.16);
    this.arms[1].rotation.set(this.basket ? 0 : swing * 0.8 + wave, 0, 0.16);
    this.mouth.visible = talking; this.smile.visible = !talking;
    if (still) return;
    this.body.scale.y = 1 + Math.sin(p * 2) * 0.008;
    this.eyes.scale.y = p % 4.6 > 4.48 ? 0.1 : 1;
    this.mouth.scale.set(1.2, 0.6 + Math.abs(Math.sin(t * 11)), 1);
  }
}
