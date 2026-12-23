import { z } from 'zod';

const quality = z.enum(['good', 'odd', 'miss']);
const ids = z.array(z.string()).default([]);
const yen = z.number().int().min(0);

/** id của vật có thể bấm trong cảnh (props/npcs có id, hoặc vật có sẵn của conbini trong src/world.tsx). */
const spot = z.string();

export const PROPS = ['gate', 'machine', 'train', 'board', 'poster', 'counter', 'shelf', 'table', 'door', 'window', 'seats', 'plant', 'clock', 'bed',
  'desk', 'mirror', 'sofa', 'tree', 'house', 'vending', 'bin', 'boxes', 'locker', 'koban', 'phone', 'stairs', 'elevator', 'building', 'river', 'water', 'lamp'] as const;
export const THEMES = ['konbini', 'supper', 'station', 'platform', 'street', 'office', 'clinic', 'shop', 'diner', 'salon', 'room', 'corridor', 'shelter'] as const;
export const LOOK_IDS = ['clerkA', 'clerkB', 'grandma', 'student', 'station', 'police', 'suit', 'suitF', 'nurse', 'doctor', 'barber', 'chef', 'neighbor', 'uncle', 'friend', 'courier', 'rescue'] as const;

const place = z.object({
  theme: z.enum(THEMES),
  width: z.number().default(2200),
  props: z.array(z.object({
    p: z.enum(PROPS), x: z.number(), id: z.string().optional(), label: z.string().optional(),
    /** Chữ trên vật, màu, bề rộng, chỗ đứng khi tương tác. */
    t: z.string().optional(), c: z.string().optional(), w: z.number().optional(), stand: z.number().optional(),
  })).default([]),
  /** name khớp với speaker của cảnh để hiện bong bóng nói. */
  npcs: z.array(z.object({
    name: z.string(), look: z.enum(LOOK_IDS), x: z.number(), behind: z.boolean().default(false), right: z.boolean().default(false),
    id: z.string().optional(), label: z.string().optional(),
  })).default([]),
});

const option = z.object({
  /** Câu nói tiếng Nhật, hoặc từ điền vào chỗ trống (cloze). */
  ja: z.string().optional(),
  /** Hành động, viết bằng tiếng Việt. */
  act: z.string().optional(),
  /** Có spot: người chơi phải bấm vào vật đó trong cảnh thay vì bấm nút. */
  spot: spot.optional(),
  next: z.string(),
  quality,
  /** Phụ phí (yên) khi chọn. */
  cost: yen.default(0),
  /** Giải thích, chỉ hiện ở phần bài học sau màn. */
  why: z.string(),
  completes: ids,
  notes: ids,
}).refine(o => o.ja || o.act, 'option cần ja hoặc act');

const challenge = z.object({
  /** order, form: options[0] là kết quả khi làm đúng, options[1] khi làm sai. */
  type: z.enum(['choice', 'cloze', 'order', 'form']),
  prompt: z.string(),
  /** Bắt buộc với cloze, chứa đúng một ＿＿ */
  template: z.string().optional(),
  /** order: các mảnh câu theo đúng thứ tự. */
  tiles: z.array(z.string()).default([]),
  /** form: answer là vị trí đáp án đúng trong options. */
  fields: z.array(z.object({ label: z.string(), options: z.array(z.string()).min(2), answer: z.number().int() })).default([]),
  hints: z.array(z.string()).max(3),
  options: z.array(option).min(2),
  /** Cảnh thanh toán: trả hóa đơn + giỏ hàng. */
  pays: z.boolean().default(false),
});

/** Cảnh đi lại tự do trong cửa hàng. */
const explore = z.object({
  goal: z.string(),
  shop: z.boolean(),
  exits: z.array(z.object({ spot, next: z.string(), needBasket: z.string().optional() })).min(1),
  /** Lời nhắc khi bấm vào vật chưa dùng được lúc này. */
  blocked: z.record(z.string()).default({}),
});

const scene = z.object({
  /** Tên bối cảnh trong places. */
  bg: z.string(),
  /** Chỗ đứng: tọa độ x, hoặc tên chỗ có sẵn của conbini. */
  at: z.union([z.string(), z.number()]),
  narr: z.string().optional(),
  speaker: z.string().optional(),
  /** [[goods]] được thay bằng tổng tiền giỏ hàng. */
  ja: z.string().optional(),
  vi: z.string().optional(),
  prop: z.enum(['hot', 'cold', 'other']).optional(),
  notes: ids,
  /** Nhiệm vụ hoàn thành ngay khi tới cảnh này. */
  completes: ids,
  challenge: challenge.optional(),
  explore: explore.optional(),
  next: z.string().optional(),
  branch: z.object({ mission: z.string().optional(), item: z.string().optional(), then: z.string(), else: z.string() }).optional(),
  end: z.boolean().default(false),
});

const item = z.object({
  spot,
  /** Hình: tên món có sẵn, hoặc pack / ticket / paper kèm màu và chữ. */
  art: z.string().optional(),
  c: z.string().optional(),
  t: z.string().optional(),
  /** Mỗi kệ chỉ được chọn một món. */
  one: z.boolean().default(false),
  name: z.string(),
  label: z.string(),
  vi: z.string(),
  price: yen,
  quality,
  why: z.string(),
  completes: ids,
  notes: ids,
});

const sign = z.object({ title: z.string(), ja: z.string(), narr: z.string(), notes: ids });

const note = z.object({
  kind: z.enum(['phrase', 'vocab', 'life']),
  title: z.string(),
  body: z.string(),
  source: z.string().url().optional(),
  checkedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

export const levelSchema = z.object({
  id: z.string(),
  chapter: z.number().int().min(1).max(10),
  /** Tốc độ giọng đọc. */
  rate: z.number().default(1),
  /** Số giây để trả lời sau khi nghe xong. Bỏ trống: không giới hạn. */
  timer: z.number().optional(),
  places: z.record(place),
  title: z.string(),
  titleJa: z.string(),
  intro: z.string(),
  missions: z.array(z.object({ id: z.string(), text: z.string(), main: z.boolean() })),
  /** Hóa đơn phải trả trong màn, ngoài giỏ hàng. */
  bill: yen.default(0),
  billLabel: z.string().default('Phí dịch vụ'),
  /** Tiền chừa cho phụ phí (túi nilon...). */
  spare: yen.default(0),
  /** Mức tiền tối thiểu khi vào màn. */
  minMoney: yen.default(6000),
  start: z.string(),
  items: z.record(item).default({}),
  signs: z.record(sign).default({}),
  scenes: z.record(scene),
  notes: z.record(note),
}).superRefine((lv, ctx) => {
  const err = (message: string) => ctx.addIssue({ code: 'custom', message });
  const missionIds = new Set(lv.missions.map(m => m.id));
  const checkNext = (from: string, to: string) => { if (!lv.scenes[to]) err(`${from}: không có cảnh "${to}"`); };
  const checkNotes = (from: string, ns: string[]) =>
    ns.forEach(n => { if (!lv.notes[n]) err(`${from}: không có ghi chú "${n}"`); });
  const checkMissions = (from: string, ms: string[]) =>
    ms.forEach(m => { if (!missionIds.has(m)) err(`${from}: không có nhiệm vụ "${m}"`); });

  if (lv.minMoney < lv.bill + lv.spare) err('minMoney phải đủ trả bill + spare');
  checkNext('start', lv.start);
  for (const [id, p] of Object.entries(lv.places)) {
    const seen = new Set<string>();
    for (const x of [...p.props, ...p.npcs]) if (x.id) {
      if (seen.has(x.id)) err(`${id}: trùng id "${x.id}"`);
      if (!x.label) err(`${id}: "${x.id}" cần label`);
      seen.add(x.id);
    }
  }
  const checkSpot = (from: string, bg: string, s: string) => {
    const p = lv.places[bg];
    if (p && p.theme !== 'konbini' && ![...p.props, ...p.npcs].some(x => x.id === s)) err(`${from}: bối cảnh ${bg} không có vật "${s}"`);
  };
  for (const [id, i] of Object.entries(lv.items)) { checkNotes(id, i.notes); checkMissions(id, i.completes); }
  for (const [id, s] of Object.entries(lv.signs)) checkNotes(id, s.notes);
  for (const [id, s] of Object.entries(lv.scenes)) {
    const exits = [s.challenge, s.explore, s.next, s.branch, s.end || undefined].filter(Boolean).length;
    if (exits !== 1) err(`${id}: cần đúng một trong challenge / explore / next / branch / end`);
    if (!lv.places[s.bg]) err(`${id}: không có bối cảnh "${s.bg}"`);
    if (s.ja && !s.vi) err(`${id}: có ja thì phải có vi`);
    if (s.next) checkNext(id, s.next);
    s.explore?.exits.forEach(e => { checkNext(id, e.next); checkSpot(id, s.bg, e.spot); });
    Object.keys(s.explore?.blocked ?? {}).forEach(b => checkSpot(id, s.bg, b));
    if (s.branch) {
      checkNext(id, s.branch.then); checkNext(id, s.branch.else);
      if (!s.branch.mission === !s.branch.item) err(`${id}: branch cần đúng một trong mission / item`);
      if (s.branch.mission) checkMissions(id, [s.branch.mission]);
      if (s.branch.item && !lv.items[s.branch.item]) err(`${id}: không có món "${s.branch.item}"`);
    }
    checkNotes(id, s.notes);
    checkMissions(id, s.completes);
    const c = s.challenge;
    if (!c) continue;
    if (c.type === 'cloze' && c.template?.split('＿＿').length !== 2) err(`${id}: cloze cần template có đúng một ＿＿`);
    if (c.type === 'order' && c.tiles.length < 3) err(`${id}: order cần ít nhất 3 mảnh`);
    if (c.type === 'form' && !c.fields.length) err(`${id}: form cần fields`);
    c.fields.forEach(f => { if (!f.options[f.answer]) err(`${id}: ô "${f.label}" có answer sai`); });
    if (['order', 'form'].includes(c.type) && (c.options.length !== 2 || c.options[0].quality !== 'good')) err(`${id}: ${c.type} cần đúng 2 kết quả, kết quả đầu là good`);
    if (!c.options.some(o => o.quality === 'good')) err(`${id}: không có lựa chọn tốt`);
    for (const o of c.options) { checkNext(id, o.next); if (o.spot) checkSpot(id, s.bg, o.spot); checkNotes(id, o.notes); checkMissions(id, o.completes); }
  }
  for (const [id, n] of Object.entries(lv.notes))
    if (n.kind === 'life' && !(n.source && n.checkedAt)) err(`${id}: mẹo đời sống cần source và checkedAt`);
});

export type Level = z.infer<typeof levelSchema>;
export type Scene = Level['scenes'][string];
export type Option = NonNullable<Scene['challenge']>['options'][number];
export type Item = Level['items'][string];
export type Place = Level['places'][string];
export type LevelInput = z.input<typeof levelSchema>;
