/** Toàn bộ hình pixel vẽ bằng code, khung logic 320x180. */
export const W = 320, H = 180;
type Ctx = CanvasRenderingContext2D;
export type Bg = 'street' | 'store' | 'home';
export type At = 'door' | 'shelf' | 'queue' | 'counter' | 'table';
export const X: Record<At, number> = { door: 26, shelf: 96, queue: 158, counter: 196, table: 128 };
const FLOOR = 150;

const HEAD = [
  '....hhhhhhh.....',
  '...hhhhhhhhh....',
  '..hhhhhhhhhhh...',
  '..hhhhhhhhhhh...',
  '..hhhhhssshhs...',
  '..hhhssssssss...',
  '..hhssssessse...',
  '..hhssssessse...',
  '..hhsssssssss...',
  '...hsbsssssb....',
  '....ssssmmss....',
  '.....sssssss....',
];
const BODY = [
  '....cccwwcc.....',
  '...ccccwwccc....',
  '..cccccccaccc...',
  '..ccaccccaccc...',
  '..ccaccccaccc...',
  '..ccaccccaccc...',
  '..ccaccccaccc...',
  '..ssaccccacss...',
  '....ccccccc.....',
];
const STAND = ['....ppppppp.....', '....ppppppp.....', '....ppp.ppp.....', '....ppp.ppp.....', '....ppp.ppp.....', '....kkk.kkk.....', '....kkkkkkkk....'];
const WALK = ['....ppppppp.....', '....ppppppp.....', '...ppp..ppp.....', '...ppp...ppp....', '..ppp....ppp....', '..kkk.....kkk...', '..kkkk....kkkk..'];

type Pal = Record<string, string>;
const skin = { s: '#f2c79c', b: '#e79a7f', m: '#b5574a', e: '#2a2233', w: '#f7f3ea', k: '#2b2a3a' };
const PLAYER: Pal = { ...skin, h: '#3b2a2f', c: '#d8573f', a: '#a83c33', p: '#34507e' };
const CLERK: Pal = { ...skin, h: '#22202c', c: '#2f9e83', a: '#1f7566', p: '#3a3a4c' };
const OTHER: Pal = { ...skin, h: '#8a8794', c: '#7a6aa8', a: '#5a4c86', p: '#5b5148' };

function sprite(c: Ctx, rows: string[], x: number, y: number, pal: Pal, flip = false) {
  rows.forEach((r, j) => [...r].forEach((ch, i) => {
    if (ch === '.') return;
    c.fillStyle = pal[ch];
    c.fillRect(x + (flip ? 15 - i : i), y + j, 1, 1);
  }));
}

/** Nhân vật phóng 2 lần cho dễ nhìn; (x, feet) là giữa chân. */
function person(c: Ctx, x: number, feet: number, pal: Pal, o: { walk?: boolean; flip?: boolean; bob?: number } = {}) {
  const rows = [...HEAD, ...BODY, ...(o.walk ? WALK : STAND)];
  c.save();
  c.translate(Math.round(x) - 16, feet - rows.length * 2 + (o.bob ?? 0));
  c.scale(2, 2);
  sprite(c, rows, 0, 0, pal, o.flip);
  c.restore();
}

const box = (c: Ctx, x: number, y: number, w: number, h: number, col: string) => { c.fillStyle = col; c.fillRect(x, y, w, h); };

function bento(c: Ctx, x: number, y: number) {
  box(c, x, y, 22, 9, '#2a2233'); box(c, x + 1, y + 1, 11, 6, '#f7f3ea'); box(c, x + 2, y + 2, 9, 4, '#25382f');
  box(c, x + 13, y + 1, 8, 3, '#e0a040'); box(c, x + 13, y + 5, 4, 2, '#d8573f'); box(c, x + 18, y + 5, 3, 2, '#7fb05a');
}

function steam(c: Ctx, x: number, y: number, t: number) {
  for (let i = 0; i < 3; i++) for (let k = 0; k < 5; k++) {
    const p = (t / 900 + k / 5) % 1;
    c.globalAlpha = 0.75 * (1 - p);
    box(c, x + i * 7 + Math.round(Math.sin(p * 6 + i) * 2), y - Math.round(p * 20), 2, 2, '#ffffff');
  }
  c.globalAlpha = 1;
}

function text(c: Ctx, s: string, x: number, y: number, col: string, size = 16) {
  c.font = `${size}px DotGothic16, monospace`;
  c.fillStyle = col;
  c.textBaseline = 'top';
  c.fillText(s, x, y);
}

function drawStore(c: Ctx) {
  box(c, 0, 0, W, FLOOR - 12, '#f1e6cf');
  box(c, 0, 0, W, 12, '#d9ccb2');
  for (let x = 20; x < W; x += 76) { box(c, x, 5, 46, 4, '#fffdf2'); box(c, x, 9, 46, 1, '#c5b798'); }
  // sàn gạch
  box(c, 0, FLOOR - 12, W, H, '#c9d3d2');
  for (let y = FLOOR - 12, r = 0; y < H; y += 10, r++) for (let x = (r % 2) * 20; x < W; x += 40) box(c, x, y, 20, 10, '#bac6c6');
  box(c, 0, FLOOR - 14, W, 2, '#97897a');
  // cửa kính, ngoài trời tối
  box(c, 4, 34, 46, 104, '#6d7f88'); box(c, 7, 37, 40, 99, '#1b2440');
  box(c, 26, 37, 2, 99, '#6d7f88');
  [[12, 48], [36, 58], [18, 76], [41, 44]].forEach(([x, y]) => box(c, x, y, 1, 1, '#f3e9b0'));
  box(c, 9, 98, 15, 38, '#2b3557'); box(c, 31, 86, 14, 50, '#263050');
  [[12, 104], [18, 104], [12, 114], [34, 94], [40, 102], [34, 112]].forEach(([x, y]) => box(c, x, y, 3, 4, '#ffcf6b'));
  // tủ cơm
  box(c, 62, 30, 88, 108, '#7f9aa3'); box(c, 65, 46, 82, 86, '#e6f1f0');
  box(c, 62, 30, 88, 15, '#d8573f'); text(c, 'お弁当', 88, 31, '#fff7e0', 12);
  const tone = ['#e0a040', '#7fb05a', '#f1c9b0', '#c9574a', '#efe3b8'];
  [66, 90, 114].forEach((y, r) => {
    box(c, 65, y, 82, 2, '#8fa7ae'); box(c, 65, y + 2, 82, 3, '#fffdf2');
    for (let i = 0; i < 5; i++) {
      box(c, 69 + i * 16, y + 3, 6, 1, '#d8573f');
      if ((i * 3 + r * 5) % 4 === 0) continue; // chỗ trống vì tối muộn
      box(c, 67 + i * 16, y - 9, 13, 9, '#33303f'); box(c, 68 + i * 16, y - 8, 11, 6, tone[(i + r * 2) % 5]); box(c, 68 + i * 16, y - 8, 5, 6, '#f7f3ea');
    }
  });
  // phía sau quầy
  box(c, 214, 30, 98, 15, '#2f9e83'); text(c, 'レジ', 251, 31, '#fff7e0', 12);
  box(c, 270, 72, 42, 30, '#50505f'); box(c, 273, 75, 27, 24, '#2a2a38'); box(c, 275, 77, 23, 20, '#f0b04a');
  box(c, 303, 77, 6, 5, '#8fe0a0'); box(c, 303, 86, 6, 3, '#9a9aa8'); box(c, 303, 92, 6, 3, '#9a9aa8');
  box(c, 266, 102, 54, 4, '#97897a');
  text(c, 'レンジ', 276, 57, '#6b5b4c', 12);
}

function drawCounter(c: Ctx, hasGoods: boolean) {
  box(c, 212, 118, 108, 6, '#fff7e0'); box(c, 212, 124, 108, 44, '#d98d52'); box(c, 212, 124, 108, 3, '#a8633a');
  for (let x = 224; x < W; x += 22) box(c, x, 131, 2, 37, '#c0763f');
  box(c, 286, 101, 24, 13, '#3a3a4c'); box(c, 288, 103, 20, 9, '#8fd3e0'); box(c, 295, 114, 6, 4, '#3a3a4c');
  box(c, 212, 104, 3, 14, '#3a3a4c'); box(c, 209, 104, 3, 11, '#8fd3e0');
  if (hasGoods) bento(c, 222, 110);
}

function drawStreet(c: Ctx, t: number) {
  box(c, 0, 0, W, H, '#161d38'); box(c, 0, 60, W, 60, '#202a4c');
  for (let i = 0; i < 40; i++) if ((Math.floor(t / 700) + i) % 9) box(c, (i * 83) % W, (i * 37) % 62, 1, 1, '#e8e2c0');
  [[0, 62, 44], [40, 44, 34], [250, 50, 36], [284, 70, 40]].forEach(([x, y, w], b) => {
    box(c, x, y, w, 100, b % 2 ? '#2a3459' : '#242d50');
    for (let j = 0; j < 7; j++) for (let i = 0; i * 9 + 11 < w; i++) if ((i * 5 + j * 3 + b) % 4 < 2) box(c, x + 5 + i * 9, y + 7 + j * 11, 4, 5, '#ffcf6b');
  });
  // cửa hàng
  box(c, 82, 66, 164, 84, '#e8dcc2'); box(c, 78, 58, 172, 6, '#d8573f'); box(c, 78, 64, 172, 14, '#fff7e0'); box(c, 78, 78, 172, 4, '#2f9e83');
  text(c, 'コンビニ', 140, 65, '#d8573f', 12);
  box(c, 88, 86, 152, 64, '#fff0b8');
  box(c, 146, 86, 36, 64, '#6d7f88'); box(c, 148, 88, 15, 62, '#fff7d6'); box(c, 165, 88, 15, 62, '#fff7d6');
  [[92, 50], [186, 50]].forEach(([x, w]) => { box(c, x, 112, w, 38, '#b9a98a'); for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) box(c, x + 3 + i * 8, 115 + j * 12, 6, 8, ['#d8573f', '#2f9e83', '#34507e', '#e0a040'][(i + j) % 4]); });
  // đường
  box(c, 0, 150, W, 30, '#3a4060'); box(c, 0, 150, W, 3, '#6a7192');
  c.globalAlpha = 0.25; box(c, 92, 153, 144, 12, '#fff0b8'); c.globalAlpha = 1;
  for (let x = 6; x < W; x += 40) box(c, x, 171, 22, 2, '#c9cde0');
}

function drawHome(c: Ctx) {
  box(c, 0, 0, W, 140, '#4a4668'); box(c, 0, 136, W, 4, '#2f2c46'); box(c, 0, 140, W, 40, '#a9a567');
  for (let x = 0; x < W; x += 80) box(c, x, 140, 2, 40, '#5f6b45');
  box(c, 0, 158, W, 2, '#5f6b45');
  box(c, 206, 28, 78, 62, '#d9ccb2'); box(c, 210, 32, 70, 54, '#161d38'); box(c, 244, 32, 2, 54, '#d9ccb2');
  box(c, 258, 40, 10, 10, '#f3e9b0'); box(c, 214, 64, 26, 22, '#242d50'); [[218, 68], [228, 74]].forEach(([x, y]) => box(c, x, y, 4, 4, '#ffcf6b'));
  box(c, 159, 0, 2, 28, '#2f2c46'); box(c, 144, 28, 32, 8, '#ffe7a0'); box(c, 148, 36, 24, 3, '#fffdf2');
  c.globalAlpha = 0.1; c.fillStyle = '#ffe7a0'; c.beginPath(); c.moveTo(146, 38); c.lineTo(174, 38); c.lineTo(244, 180); c.lineTo(76, 180); c.fill(); c.globalAlpha = 1;
  // thùng các-tông: mới chuyển tới
  box(c, 24, 104, 42, 36, '#c0915a'); box(c, 24, 104, 42, 4, '#a87a47'); box(c, 42, 104, 6, 36, '#dcb47c');
  box(c, 34, 80, 30, 24, '#cc9d66'); box(c, 46, 80, 5, 24, '#e2bf8c');
}

export type Frame = {
  bg: Bg; x: number; walking: boolean; t: number;
  speaker?: 'clerk' | 'other'; goods: boolean; queue: boolean; prop?: 'hot' | 'cold';
};

function bubble(c: Ctx, x: number, y: number, t: number) {
  box(c, x, y, 20, 12, '#2a2233'); box(c, x + 1, y + 1, 18, 10, '#fffdf2'); box(c, x + 8, y + 11, 4, 3, '#fffdf2');
  for (let i = 0; i < 3; i++) box(c, x + 4 + i * 5, y + (Math.floor(t / 220) % 3 === i ? 4 : 5), 2, 2, '#2a2233');
}

export function draw(c: Ctx, f: Frame) {
  c.imageSmoothingEnabled = false;
  const breathe = Math.floor(f.t / 600) % 2;
  const step = f.walking && Math.floor(f.t / 130) % 2 === 1;
  if (f.bg === 'street') {
    drawStreet(c, f.t);
    person(c, f.x, 166, PLAYER, { walk: step });
  } else if (f.bg === 'store') {
    drawStore(c);
    person(c, 250, FLOOR - 8, CLERK, { flip: true, bob: breathe });
    drawCounter(c, f.goods);
    if (f.queue) person(c, 112, 170, OTHER);
    person(c, f.x, 170, PLAYER, { walk: step });
    if (f.speaker === 'clerk') bubble(c, 240, 68 + breathe, f.t);
    if (f.speaker === 'other') bubble(c, 102, 98, f.t);
  } else {
    drawHome(c);
    person(c, f.x, 160, PLAYER, { bob: breathe });
    box(c, 118, 138, 92, 5, '#8a5a3a'); box(c, 118, 143, 92, 3, '#6b4229'); box(c, 124, 146, 6, 18, '#6b4229'); box(c, 198, 146, 6, 18, '#6b4229');
    bento(c, 156, 129);
    if (f.prop === 'hot') steam(c, 160, 125, f.t);
  }
}
