import type { Level } from './schema';

export const REPLAY_FEE = 100;
export const SCRIPT_FEE = 300;
export const START_MONEY = 10000;
const WAGE = 6000, WAGE_PER_STAR = 1000;

/** option = null: cảnh chỉ xem/nghe rồi bấm tiếp tục. */
export type LogEntry = { scene: string; option: number | null };
export type Run = {
  scene: string; done: string[]; notes: string[]; log: LogEntry[]; ended: boolean;
  startMoney: number; money: number;
  basket: string[]; paid: boolean;
  /** Tiền đã tốn cho việc nghe lại và xem chữ. */
  fees: number;
  hints: number;
  /** Ở cảnh hiện tại: số lần nghe lại, và đã mở chữ chưa. */
  replays: number; script: boolean;
  /** Tổng số lần nghe lại từ lần thứ hai trở đi + số lần mở chữ. */
  extra: number;
  /** Số lần để quá giờ. */
  slow: number;
};

const union = (a: string[], b: string[]) => [...new Set([...a, ...b])];

/** Vào một cảnh: đi qua các cảnh rẽ nhánh tự động và nhặt ghi chú. */
function enter(level: Level, run: Run, id: string): Run {
  const { branch, notes, completes } = level.scenes[id];
  if (branch) {
    const yes = branch.mission ? run.done.includes(branch.mission) : run.basket.includes(branch.item!);
    return enter(level, run, yes ? branch.then : branch.else);
  }
  return { ...run, scene: id, notes: union(run.notes, notes), done: union(run.done, completes), replays: 0, script: false };
}

/** Thiếu tiền thì được ứng cho đủ mua đồ trong màn, để không bao giờ bị kẹt. */
export function startRun(level: Level, money = START_MONEY): Run {
  const m = Math.max(money, level.minMoney);
  return enter(level, {
    scene: level.start, done: [], notes: [], log: [], ended: false, startMoney: m, money: m,
    basket: [], paid: false, fees: 0, hints: 0, replays: 0, script: false, extra: 0, slow: 0,
  }, level.start);
}

export const basketTotal = (level: Level, run: Run) => run.basket.reduce((n, i) => n + level.items[i].price, 0);
/** Tiền còn phải trả trong màn; không cho tiêu lẹm vào phần này. */
const due = (level: Level, run: Run) => (run.paid ? 0 : level.bill + level.spare + basketTotal(level, run));
export const canAfford = (level: Level, run: Run, amount: number) => run.money - amount >= due(level, run);

export function advance(level: Level, run: Run): Run {
  const s = level.scenes[run.scene];
  if (!s.end && !s.next) return run;
  const next = { ...run, log: [...run.log, { scene: run.scene, option: null }] };
  return s.end ? { ...next, ended: true } : enter(level, next, s.next!);
}

export function choose(level: Level, run: Run, option: number): Run {
  const c = level.scenes[run.scene].challenge;
  const o = c?.options[option];
  if (!c || !o) return run;
  const bought = c.pays ? run.basket.map(i => level.items[i]) : [];
  const cost = o.cost + (c.pays ? level.bill + basketTotal(level, run) : 0);
  return enter(level, {
    ...run,
    money: run.money - cost,
    paid: run.paid || c.pays,
    done: union(run.done, [...o.completes, ...bought.flatMap(i => i.completes)]),
    notes: union(run.notes, [...o.notes, ...bought.flatMap(i => i.notes)]),
    log: [...run.log, { scene: run.scene, option }],
  }, o.next);
}

const shopping = (level: Level, run: Run) => !!level.scenes[run.scene].explore?.shop;

export function toggleItem(level: Level, run: Run, id: string): Run {
  if (!shopping(level, run) || !level.items[id]) return run;
  if (run.basket.includes(id)) return { ...run, basket: run.basket.filter(i => i !== id) };
  const it = level.items[id];
  const kept = it.one ? { ...run, basket: run.basket.filter(i => level.items[i].spot !== it.spot) } : run;
  return canAfford(level, kept, it.price) ? { ...kept, basket: [...kept.basket, id] } : run;
}

export const readSign = (level: Level, run: Run, spot: string): Run =>
  ({ ...run, notes: union(run.notes, level.signs[spot]?.notes ?? []) });

/** Đi khỏi cảnh khám phá qua một vật. Trả về lời nhắc nếu chưa đi được. */
export function leave(level: Level, run: Run, spot: string): Run | string {
  const ex = level.scenes[run.scene].explore;
  const exit = ex?.exits.find(e => e.spot === spot);
  if (!exit) return ex?.blocked[spot] ?? 'Lúc này chưa cần tới chỗ đó.';
  if (exit.needBasket && !run.basket.length) return exit.needBasket;
  // thứ chỉ để chọn, không phải trả tiền (gói cước, căn hộ), thì tính ngay khi rời kệ
  const picked = ex!.shop ? run.basket.map(i => level.items[i]).filter(i => !i.price) : [];
  return enter(level, {
    ...run,
    done: union(run.done, picked.flatMap(i => i.completes)),
    notes: union(run.notes, picked.flatMap(i => i.notes)),
  }, exit.next);
}

export const tooSlow = (run: Run): Run => ({ ...run, slow: run.slow + 1 });

export const hint = (run: Run): Run => ({ ...run, hints: run.hints + 1 });

const charge = (run: Run, fee: number): Run => ({ ...run, money: run.money - fee, fees: run.fees + fee });

/** Lần nghe lại đầu tiên của mỗi câu chỉ tốn tiền, từ lần hai còn bị hạ đánh giá. */
export function replay(level: Level, run: Run): Run {
  // không thu phí khi đang đi mua, kẻo hết tiền trước lúc lấy đồ
  if (level.scenes[run.scene].explore || !canAfford(level, run, REPLAY_FEE)) return run;
  return { ...charge(run, REPLAY_FEE), replays: run.replays + 1, extra: run.extra + (run.replays >= 1 ? 1 : 0) };
}

export function showScript(level: Level, run: Run): Run {
  if (run.script || level.scenes[run.scene].explore || !canAfford(level, run, SCRIPT_FEE)) return run;
  return { ...charge(run, SCRIPT_FEE), script: true, extra: run.extra + 1 };
}

/** Bật chế độ luôn hiện chữ thì không lấy được sao tự nhiên. */
export const useText = (run: Run): Run => ({ ...run, extra: Math.max(1, run.extra) });

/**
 * 1 sao: đủ nhiệm vụ chính. +1: đủ nhiệm vụ phụ.
 * +1: tự nhiên, tức là lệch ý + chọn nhầm món + quá giờ + gợi ý ≤ 1 và không câu nào nghe lại quá 1 lần.
 * Nghe quá từ 3 lần trở lên thì trừ thêm 1 sao (không xuống dưới 1).
 */
export function score(level: Level, run: Run) {
  const has = (main: boolean) => level.missions.filter(m => m.main === main).every(m => run.done.includes(m.id));
  const slips = run.log.filter(l => l.option !== null && level.scenes[l.scene].challenge!.options[l.option].quality !== 'good').length
    + run.basket.filter(i => level.items[i].quality !== 'good').length + run.slow;
  const main = has(true);
  const subs = has(false);
  const natural = slips + run.hints <= 1 && run.extra === 0;
  const raw = 1 + Number(subs) + Number(natural) - Number(run.extra >= 3);
  const stars = main ? Math.max(1, raw) : 0;
  return { main, subs, natural, slips, stars, wage: WAGE + WAGE_PER_STAR * stars };
}
