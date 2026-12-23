import { describe, expect, it } from 'vitest';
import raw from '../content/levels/01-konbini.json';
import { levels as LEVELS } from '../content';
import { advance, canAfford, choose, hint, leave, readSign, replay, REPLAY_FEE, score, showScript, startRun, toggleItem, tooSlow, type Run } from './engine';
import { dictWords, plain, ruby } from './ja';
import { levelSchema, type Level } from './schema';

const level = LEVELS[0];
const goodIdx = (lv: Level, s: string) => lv.scenes[s].challenge!.options.findIndex(o => o.quality === 'good');

type Opt = { pick?: Record<string, number>; buy?: string[]; each?: (r: Run) => Run; money?: number };
/** Chơi bằng cách luôn chọn đáp án tốt đầu tiên và lối ra đầu tiên, trừ khi pick nói khác. */
function playLevel(lv: Level, { pick = {}, buy, each = r => r, money }: Opt = {}): Run {
  const goods = buy ?? Object.keys(lv.items).filter(i => lv.items[i].quality === 'good');
  let run = startRun(lv, money);
  for (let i = 0; i < 100 && !run.ended; i++) {
    run = each(run);
    const s = lv.scenes[run.scene];
    if (s.explore) {
      if (s.explore.shop) for (const b of goods) run = toggleItem(lv, run, b);
      const r = leave(lv, run, s.explore.exits[0].spot);
      if (typeof r === 'string') throw new Error(r);
      run = r;
    } else run = s.challenge ? choose(lv, run, pick[run.scene] ?? goodIdx(lv, run.scene)) : advance(lv, run);
  }
  return run;
}
const play = (o: Opt = {}) => playLevel(level, { buy: ['nori', 'mugi'], ...o });
const stars = (o?: Opt) => score(level, play(o)).stars;
const listen = (n: number, scenes: string[]) => (r: Run) => {
  if (scenes.includes(r.scene)) for (let i = 0; i < n; i++) r = replay(level, r);
  return r;
};

describe('màn 1: cốt truyện', () => {
  it('báo lỗi khi next trỏ sai', () => {
    const bad = structuredClone(raw) as any;
    bad.scenes.called.next = 'khong-co';
    expect(levelSchema.safeParse(bad).success).toBe(false);
  });
  it('chơi chuẩn được 3 sao và cơm nóng', () => {
    const run = play();
    expect(run.scene).toBe('home-hot');
    expect(run.money).toBe(10000 - 4600 - 548 - 140);
    expect(score(level, run).stars).toBe(3);
  });
  it('từ chối hâm mà không cứu được thì cơm nguội, 0 sao', () => {
    const run = play({ pick: { warm: 1, cold: 1 } });
    expect(run.scene).toBe('home-cold');
    expect(score(level, run).stars).toBe(0);
  });
  it('từ chối nhầm rồi đổi ý thì vẫn 3 sao; thêm một gợi ý nữa thì mất sao', () => {
    expect(stars({ pick: { warm: 1 } })).toBe(3);
    expect(stars({ pick: { warm: 1 }, each: r => (r.scene === 'bag' ? hint(r) : r) })).toBe(2);
  });
  it('quá giờ hai lần thì mất sao', () => {
    expect(stars({ each: r => (r.scene === 'warm' ? tooSlow(tooSlow(r)) : r) })).toBe(2);
  });
});

describe('màn 1: mua đồ', () => {
  it('mua mì lạnh thì không được hỏi hâm và không có bữa nóng', () => {
    const run = play({ buy: ['soba'] });
    expect(run.log.some(l => l.scene === 'warm')).toBe(false);
    expect(run.scene).toBe('home-other');
    expect(score(level, run).stars).toBe(0);
  });
  it('mua đồ uống có đường thì hỏng nhiệm vụ phụ', () => {
    expect(play({ buy: ['nori', 'tea'] }).done).not.toContain('drink');
  });
  it('không cho ra quầy với giỏ rỗng, bỏ lại được món đã lấy', () => {
    let run = toggleItem(level, startRun(level), 'tea');
    expect(run.basket).toEqual(['tea']);
    run = toggleItem(level, run, 'tea');
    expect(leave(level, run, 'queue')).toBeTypeOf('string');
    expect(leave(level, run, 'door')).toBeTypeOf('string');
  });
});

describe('nghe và tiền', () => {
  it('nghe lại 1 lần mỗi câu chỉ tốn tiền, không mất sao', () => {
    const run = play({ each: listen(1, ['queue', 'warm', 'bag']) });
    expect(run.fees).toBe(3 * REPLAY_FEE);
    expect(score(level, run).stars).toBe(3);
  });
  it('nghe lại lần 2 mất một sao, từ 3 lần quá mức mất hai sao', () => {
    expect(stars({ each: listen(2, ['warm']) })).toBe(2);
    expect(stars({ each: listen(2, ['warm', 'bag', 'pay']) })).toBe(1);
  });
  it('xem chữ mất tiền và mất sao', () => {
    const run = play({ each: r => (r.scene === 'warm' ? showScript(level, r) : r) });
    expect(run.fees).toBe(300);
    expect(score(level, run).stars).toBe(2);
  });
  it('không bao giờ âm tiền, kể cả khi vào màn với 0 yên và nghe lại liên tục', () => {
    const run = play({ money: 0, pick: { bag: 2 }, buy: Object.keys(level.items), each: listen(30, Object.keys(level.scenes)) });
    expect(run.startMoney).toBe(6000);
    expect(run.ended).toBe(true);
    expect(run.money).toBeGreaterThanOrEqual(0);
    expect(canAfford(level, startRun(level, 0), 1400)).toBe(false);
  });
});

/** Số ngẫu nhiên lặp lại được, để lỗi luôn tái hiện. */
const random = (seed: number) => () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };

function wander(lv: Level, seed: number) {
  const rnd = random(seed);
  const any = (n: number) => Math.floor(rnd() * n);
  let run = startRun(lv, 0);
  let steps = 0;
  for (; steps < 300 && !run.ended; steps++) {
    for (let k = any(4); k > 0; k--) run = replay(lv, run);
    if (rnd() < .2) run = showScript(lv, run);
    const s = lv.scenes[run.scene];
    if (s.explore) {
      if (s.explore.shop) for (const id of Object.keys(lv.items)) if (rnd() < .5) run = toggleItem(lv, run, id);
      const r = leave(lv, run, s.explore.exits[any(s.explore.exits.length)].spot);
      if (typeof r !== 'string') run = r;
    } else run = s.challenge ? choose(lv, run, any(s.challenge.options.length)) : advance(lv, run);
    if (run.money < 0) throw new Error(`${lv.id}/${run.scene}: tiền âm ${run.money}`);
  }
  return { run, steps };
}

it('có đủ 50 màn, mỗi chương 5 màn, id khớp thứ tự', () => {
  expect(LEVELS.map(l => Number(l.id.slice(0, 2)))).toEqual(Array.from({ length: 50 }, (_, i) => i + 1));
  expect(LEVELS.map(l => l.chapter)).toEqual(LEVELS.map((_, i) => Math.floor(i / 5) + 1));
});

it('một chữ không có hai cách đọc khác nhau giữa các file furigana', () => {
  const seen = new Map<string, string>();
  const clash = dictWords.filter(w => { const old = seen.get(plain(w)); seen.set(plain(w), old ?? w); return old && old !== w; });
  expect(clash).toEqual([]);
});

/** Từ màn 21 câu thoại dài hơn hẳn nên đồng hồ được nới lại, rồi ngắn dần lần nữa. */
const SEASON2 = 20;
it('độ khó tăng dần: giọng nhanh dần, gợi ý ít dần, đồng hồ ngắn dần', () => {
  LEVELS.slice(1).forEach((l, i) => expect(l.rate, l.id).toBeGreaterThanOrEqual(LEVELS[i].rate));
  const timers = LEVELS.map(l => l.timer ?? Infinity);
  timers.slice(1).forEach((t, i) => { if (i + 1 !== SEASON2) expect(t, LEVELS[i + 1].id).toBeLessThanOrEqual(timers[i]); });
  const perChapter = [...new Set(LEVELS.map(l => l.chapter))].map(c => {
    const all = LEVELS.filter(l => l.chapter === c).flatMap(l => Object.values(l.scenes)).flatMap(s => (s.challenge ? [s.challenge.hints.length] : []));
    return all.reduce((a, b) => a + b, 0) / all.length;
  });
  expect(perChapter).toEqual([...perChapter].sort((a, b) => b - a));
});

it('từ chương 5, lời thoại dài hơn hẳn và mỗi màn nhiều thử thách hơn trước', () => {
  const stat = [[1, 2, 3, 4], [5], [6], [7], [8], [9], [10]].map(cs => {
    const lvs = LEVELS.filter(l => cs.includes(l.chapter)), scenes = lvs.flatMap(l => Object.values(l.scenes));
    const said = scenes.flatMap(s => (s.ja ? [plain(s.ja).length] : []));
    return { long: said.reduce((a, b) => a + b, 0) / said.length, tasks: scenes.filter(s => s.challenge).length / lvs.length };
  });
  const [old, ...rest] = stat;
  rest.forEach((s, i) => { expect(s.long, `chương ${i + 5}: độ dài`).toBeGreaterThan(old.long * 1.4); expect(s.tasks, `chương ${i + 5}: thử thách`).toBeGreaterThan(old.tasks); });
});

describe.each(LEVELS.map(l => [l.id, l] as const))('%s', (_, lv) => {
  const exits = (id: string) => {
    const s = lv.scenes[id];
    return [...(s.challenge?.options.map(o => o.next) ?? []), ...(s.explore?.exits.map(e => e.next) ?? []),
      ...(s.next ? [s.next] : []), ...(s.branch ? [s.branch.then, s.branch.else] : [])];
  };
  it('chơi chuẩn được 3 sao', () => {
    const run = playLevel(lv);
    const missing = lv.missions.filter(m => !run.done.includes(m.id)).map(m => m.id);
    expect({ ended: run.ended, missing, stars: score(lv, run).stars }).toEqual({ ended: true, missing: [], stars: 3 });
  });
  it('luôn chọn dở nhất thì không được 3 sao', () => {
    const pick = Object.fromEntries(Object.entries(lv.scenes).filter(([, s]) => s.challenge)
      .map(([id, s]) => [id, s.challenge!.options.reduce((b, o, i, a) => (o.quality === 'miss' || (o.quality === 'odd' && a[b].quality === 'good') ? i : b), 0)]));
    expect(score(lv, playLevel(lv, { pick })).stars).toBeLessThan(3);
  });
  it('chơi bừa 300 lượt đều kết thúc và không âm tiền', () => {
    for (let seed = 1; seed <= 300; seed++) expect(wander(lv, seed).run.ended, `seed ${seed}`).toBe(true);
  });
  it('có hóa đơn thì đường nào cũng trả đúng một lần', () => {
    if (lv.bill) for (let seed = 1; seed <= 100; seed++) {
      const { run } = wander(lv, seed);
      expect(run.log.filter(l => lv.scenes[l.scene].challenge?.pays).length, `seed ${seed}`).toBe(1);
    }
  });
  it('mọi cảnh đều tới được và đều đi được tới kết thúc', () => {
    const seen = new Set<string>();
    const visit = (id: string) => { if (!seen.has(id)) { seen.add(id); exits(id).forEach(visit); } };
    visit(lv.start);
    expect([...seen].sort()).toEqual(Object.keys(lv.scenes).sort());
    const ends = new Set(Object.keys(lv.scenes).filter(k => lv.scenes[k].end));
    for (let n = -1; n !== ends.size;) {
      n = ends.size;
      for (const k of seen) if (exits(k).some(e => ends.has(e))) ends.add(k);
    }
    expect(ends.size).toBe(seen.size);
  });
  it('mọi ghi chú đều có thể mở khóa', () => {
    const used = new Set([
      ...Object.values(lv.scenes).flatMap(s => [...s.notes, ...(s.challenge?.options.flatMap(o => o.notes) ?? [])]),
      ...Object.values(lv.items).flatMap(i => i.notes),
      ...Object.keys(lv.signs).flatMap(s => readSign(lv, startRun(lv), s).notes),
    ]);
    expect([...used].sort()).toEqual(Object.keys(lv.notes).sort());
  });
  it('mọi chữ Hán người chơi đọc đều có furigana', () => {
    const texts = [
      lv.titleJa, lv.intro, ...lv.missions.map(m => m.text),
      ...Object.values(lv.scenes).flatMap(s => {
        const c = s.challenge;
        return [s.ja, s.narr, s.explore?.goal, ...(c ? [c.prompt, c.template, ...c.tiles, ...c.hints, ...c.fields.flatMap(f => [f.label, ...f.options]), ...c.options.flatMap(o => [o.ja, o.act, o.why])] : [])];
      }),
      ...Object.values(lv.items).flatMap(i => [i.name, i.label, i.why]), ...Object.values(lv.signs).flatMap(s => [s.ja, s.narr]),
      ...Object.values(lv.notes).flatMap(n => [n.title, n.body]),
    ].filter((t): t is string => !!t);
    const bare = texts.map(t => ruby(t, lv.chapter)).map(t => t.replace(/\{[^}]+\}/g, '')).filter(t => /[一-龯々]/.test(t));
    expect(bare).toEqual([]);
  });
});
