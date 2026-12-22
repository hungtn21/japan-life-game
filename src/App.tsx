import { useEffect, useMemo, useState } from 'react';
import { levels } from '../content';
import {
  advance, basketTotal, canAfford, choose, hint, leave, readSign, replay, REPLAY_FEE, score, SCRIPT_FEE,
  showScript, startRun, toggleItem, tooSlow, useText, type Run,
} from './engine';
import { Ja, plain, Vi } from './ja';
import type { Item, Level, Option, Scene } from './schema';
import { hush, speak, useHasJaVoice } from './speech';
import { Stage } from './Stage';
import { fromCode, load, persist, toCode, type Save } from './store';
import { ItemArt, LOOKS } from './world';

const CHAPTERS = ['Những ngày đầu', 'Ổn định cuộc sống', 'Sinh hoạt hằng ngày', 'Thử thách người lớn'];
type Screen = { name: 'title' } | { name: 'map' } | { name: 'play'; level: Level } | { name: 'result'; level: Level; run: Run } | { name: 'book' } | { name: 'backup' };
type Common = { save: Save; update: (p: Partial<Save>) => void; go: (s: Screen) => void };

const yen = (n: number) => `${n.toLocaleString('en-US')}円`;
const Stars = ({ n }: { n: number }) => <span className="stars" role="img" aria-label={`${n} trên 3 sao`}>{'★'.repeat(n)}<i>{'★'.repeat(3 - n)}</i></span>;
const Money = ({ n }: { n: number }) => <span className="money" aria-label={`Tiền: ${n} yên`}><i aria-hidden>¥</i><b key={n}>{n.toLocaleString('en-US')}</b></span>;

export function App() {
  const [save, setSave] = useState(load);
  const [screen, setScreen] = useState<Screen>({ name: 'title' });
  useEffect(() => persist(save), [save]);
  const common: Common = {
    save,
    update: p => setSave(s => ({ ...s, ...p })),
    go: s => { hush(); setScreen(s); scrollTo(0, 0); },
  };
  return (
    <>
      {screen.name === 'title' && <Title {...common} />}
      {screen.name === 'map' && <LevelMap {...common} />}
      {screen.name === 'play' && <Play key={screen.level.id} {...common} level={screen.level} />}
      {screen.name === 'result' && <Result {...common} level={screen.level} run={screen.run} />}
      {screen.name === 'book' && <Book {...common} />}
      {screen.name === 'backup' && <Backup {...common} />}
    </>
  );
}

function Settings({ save, update }: Common) {
  const hasVoice = useHasJaVoice();
  return (
    <div className="settings">
      <label><input type="checkbox" checked={save.furi} onChange={e => update({ furi: e.target.checked })} /> Hiện furigana</label>
      {hasVoice
        ? <label><input type="checkbox" checked={save.text} onChange={e => update({ text: e.target.checked })} /> Luôn hiện lời thoại (mất sao tự nhiên)</label>
        : <p>Trình duyệt này không có giọng tiếng Nhật, nên lời thoại sẽ hiện bằng chữ. Muốn luyện nghe, hãy thử Chrome hoặc Edge.</p>}
    </div>
  );
}

const passed = (save: Save, i: number) => i < 0 || (save.stars[levels[i].id] ?? 0) > 0;
const nextLevel = (save: Save) => Math.max(0, levels.findIndex((_, i) => !passed(save, i)));

function LevelMap(c: Common) {
  const { save, go } = c;
  const total = levels.reduce((n, l) => n + (save.stars[l.id] ?? 0), 0);
  return (
    <main className="page">
      <div className="bar"><button className="pill" onClick={() => go({ name: 'title' })}>Quay lại</button><span className="pill">{total}/{levels.length * 3} sao</span><Money n={save.money} /></div>
      {CHAPTERS.map((name, k) => (
        <section key={name}>
          <h2>Chương {k + 1}: {name}</h2>
          <div className="map">
            {levels.map((l, i) => l.chapter === k + 1 && (
              <button key={l.id} disabled={!save.unlock && !passed(save, i - 1) && !passed(save, i)} onClick={() => go({ name: 'play', level: l })}>
                <b>{i + 1}</b><span>{l.title}<small lang="ja">{l.titleJa}</small></span><Stars n={save.stars[l.id] ?? 0} />
              </button>
            ))}
          </div>
        </section>
      ))}
      <p>Được ít nhất 1 sao thì mở màn kế tiếp.</p>
      <label className="unlock"><input type="checkbox" checked={save.unlock} onChange={e => c.update({ unlock: e.target.checked })} /> Mở khóa tất cả màn</label>
    </main>
  );
}

function Title(c: Common) {
  const cur = nextLevel(c.save);
  // nền là bối cảnh mở đầu của màn sắp chơi
  const scene = levels[cur].scenes[levels[cur].start];
  const count = Object.values(c.save.notes).flat().length;
  return (
    <div className="screen">
      <Stage bg={scene.bg} place={levels[cur].places[scene.bg]} at={scene.at} />
      <header className="hud"><span /><Money n={c.save.money} /></header>
      <main className="dock title">
        <h1><span lang="ja">日本生活クエスト</span></h1>
        <p className="lead">Sống thử một ngày ở Nhật. Cứ va vấp trước, hiểu ra sau.</p>
        <button className="btn primary wide" onClick={() => c.go({ name: 'play', level: levels[cur] })}>
          <span>Màn {cur + 1}: {levels[cur].title}</span><Stars n={c.save.stars[levels[cur].id] ?? 0} />
        </button>
        <button className="btn wide" onClick={() => c.go({ name: 'map' })}><span>Chọn màn</span><span>{levels.filter((_, i) => passed(c.save, i)).length}/{levels.length} đã qua</span></button>
        <button className="btn wide" onClick={() => c.go({ name: 'book' })}><span>Sổ tay</span><span>{count} mục</span></button>
        <button className="link light" onClick={() => c.go({ name: 'backup' })}>Chuyển tiến trình sang máy khác</button>
      </main>
    </div>
  );
}

const shuffle = (n: number) => {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

function OptionText({ o, furi }: { o: Option; furi: boolean }) {
  return o.ja ? <Ja text={o.ja} furi={furi} /> : <Vi text={o.act!} furi={furi} />;
}

type Challenge = NonNullable<Scene['challenge']>;
/** Xếp câu và điền phiếu cần nhiều thao tác nên được thêm giờ. */
const seconds = (base: number, ch: Challenge) => Math.round(base * (ch.type === 'order' ? 2 : ch.type === 'form' ? 1 + ch.fields.length / 2 : 1));

/** Xếp các mảnh thành câu. */
function OrderTiles({ ch, furi, onDone }: { ch: Challenge; furi: boolean; onDone: (ok: boolean) => void }) {
  const [mix] = useState(() => {
    let a = shuffle(ch.tiles.length);
    while (a.every((x, i) => x === i)) a = shuffle(ch.tiles.length);
    return a;
  });
  const [picked, setPicked] = useState<number[]>([]);
  const chip = (i: number, on: () => void) => <button key={i} className="tile" onClick={on}><Ja text={ch.tiles[i]} furi={furi} /></button>;
  return (
    <>
      <div className="answer" aria-label="Câu của bạn">{picked.map(i => chip(i, () => setPicked(picked.filter(x => x !== i))))}{!picked.length && <span className="soft">Chạm các mảnh bên dưới để ghép câu</span>}</div>
      <div className="tiles">{mix.filter(i => !picked.includes(i)).map(i => chip(i, () => setPicked([...picked, i])))}</div>
      <button className="btn primary wide center" disabled={picked.length < ch.tiles.length} onClick={() => onDone(picked.every((x, i) => ch.tiles[x] === ch.tiles[i]))}>Nói câu này</button>
    </>
  );
}

function FormSheet({ ch, furi, onDone }: { ch: Challenge; furi: boolean; onDone: (ok: boolean) => void }) {
  const [mix] = useState(() => ch.fields.map(f => shuffle(f.options.length)));
  const [vals, setVals] = useState<(number | undefined)[]>(() => ch.fields.map(() => undefined));
  return (
    <>
      <div className="sheet">
        {ch.fields.map((f, k) => (
          <fieldset key={k}><legend><Ja text={f.label} furi={furi} /></legend>
            {mix[k].map(i => <button key={i} className="tile" aria-pressed={vals[k] === i} onClick={() => setVals(vals.map((v, j) => (j === k ? i : v)))}><Ja text={f.options[i]} furi={furi} /></button>)}
          </fieldset>
        ))}
      </div>
      <button className="btn primary wide center" disabled={vals.includes(undefined)} onClick={() => onDone(ch.fields.every((f, k) => f.answer === vals[k]))}>Xong</button>
    </>
  );
}

const Art = ({ id, i }: { id: string; i: Item }) => <svg viewBox="-75 -62 150 118" aria-hidden><ItemArt id={i.art ?? id} c={i.c} t={i.t} /></svg>;

function MissionList({ level, run, furi }: { level: Level; run: Run; furi: boolean }) {
  return (
    <ul className="missions">
      {level.missions.map(m => <li key={m.id} className={run.done.includes(m.id) ? 'done' : ''}><Vi text={m.text} furi={furi} />{!m.main && <small> (phụ)</small>}</li>)}
    </ul>
  );
}

function Play(c: Common & { level: Level }) {
  const { level, save, go } = c;
  const [run, setRun] = useState(() => startRun(level, save.money));
  const [begun, setBegun] = useState(false);
  const [shown, setShown] = useState(0);
  const [look, setLook] = useState<string>();
  const [toast, setToast] = useState<{ text: string }>();
  const [talking, setTalking] = useState(false);
  const [broken, setBroken] = useState(false);
  const hasVoice = useHasJaVoice() && !broken;

  const s = level.scenes[run.scene];
  const ch = s.challenge;
  const free = !!s.explore;
  // mỗi lần vào cảnh là một visit mới, kể cả khi quay lại cảnh cũ
  const visit = `${run.log.length}-${run.scene}`;
  const order = useMemo(() => shuffle(ch?.options.length ?? 0), [visit]);
  const fill = (t: string) => t.replace('[[goods]]', basketTotal(level, run).toLocaleString('en-US'));
  const place = level.places[s.bg];
  const konbini = place.theme === 'konbini';
  const who = place.npcs.find(n => n.name === s.speaker);
  const how = { male: !!who && !!LOOKS[who.look].male, rate: level.rate };
  const say = () => { if (s.ja) speak(plain(fill(s.ja)), how, { talking: setTalking, fail: () => setBroken(true) }); };

  useEffect(() => {
    setShown(0); setLook(undefined); setTalking(false); hush();
    if (begun && hasVoice) say();
  }, [visit, begun]);
  useEffect(() => { if (begun && save.text && hasVoice) setRun(useText); }, [begun, save.text, hasVoice]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(undefined), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const next = () => {
    const r = advance(level, run);
    if (!r.ended) { setRun(r); return; }
    const { stars, wage } = score(level, r);
    c.update({
      money: r.money + wage,
      stars: { ...save.stars, [level.id]: Math.max(stars, save.stars[level.id] ?? 0) },
      notes: { ...save.notes, [level.id]: [...new Set([...(save.notes[level.id] ?? []), ...r.notes])] },
    });
    go({ name: 'result', level, run: r });
  };

  const onSpot = (spot: string) => {
    if (ch) {
      const i = ch.options.findIndex(o => o.spot === spot);
      if (i >= 0) setRun(choose(level, run, i));
      return;
    }
    if (!s.explore) return;
    if (level.signs[spot]) { setRun(readSign(level, run, spot)); setLook(spot); return; }
    if (s.explore.shop && Object.values(level.items).some(i => i.spot === spot)) { setLook(spot); return; }
    const r = leave(level, run, spot);
    if (typeof r === 'string') setToast({ text: r }); else setRun(r);
  };

  if (!begun) return (
    <div className="screen">
      <Stage bg={s.bg} place={place} at={s.at} />
      <header className="hud"><button className="pill" onClick={() => go({ name: 'map' })}>Quay lại</button><Money n={run.money} /></header>
      <main className="dock tall">
        <section className="panel">
          <h2>Màn {levels.indexOf(level) + 1}: {level.title}</h2>
          <p><Vi text={level.intro} furi={save.furi} /></p>
          {level.timer && <p className="soft">Màn này có giới hạn thời gian: {level.timer} giây cho mỗi câu, tính từ lúc nghe xong. Ghép câu và điền phiếu được thêm giờ.</p>}
          <h3>Nhiệm vụ</h3>
          <MissionList level={level} run={run} furi={save.furi} />
          {run.startMoney > save.money && <p className="soft">Ví bạn hơi mỏng, nên đồng nghiệp cho ứng thêm {yen(run.startMoney - save.money)}.</p>}
          <Settings {...c} />
          <button className="btn primary wide center" onClick={() => setBegun(true)}>Bắt đầu</button>
        </section>
      </main>
    </div>
  );

  const speaker = talking ? s.speaker : undefined;
  const atCounter = s.at === 'counter';
  const spots: string[] = look ? [] : free
    ? [...new Set([...Object.keys(level.signs), ...Object.values(level.items).map(i => i.spot), ...s.explore!.exits.map(e => e.spot), ...Object.keys(s.explore!.blocked)])]
    : ch?.options.flatMap(o => o.spot ?? []) ?? [];
  const text = !hasVoice || save.text || run.script;
  const doneCount = run.done.length;

  return (
    <div className="screen">
      <Stage bg={s.bg} place={place} at={s.at} free={free} paused={!!look} spots={spots} onSpot={onSpot} basket={run.basket} speaking={speaker}
        queue={s.at === 'queue'} goods={konbini && atCounter && !free} paying={konbini && run.scene.startsWith('touch')} stub={konbini && run.scene === 'stub'} prop={s.prop} />

      <header className="hud">
        <details className="quests">
          <summary className="pill">Nhiệm vụ {doneCount}/{level.missions.length}</summary>
          <div className="panel">
            <MissionList level={level} run={run} furi={save.furi} />
            <Settings {...c} />
            <button className="link" onClick={() => go({ name: 'title' })}>Bỏ dở, về màn hình chính</button>
          </div>
        </details>
        <div className="right">
          {basketTotal(level, run) > 0 && !run.paid && <span className="pill">Giỏ {run.basket.length} món, {yen(basketTotal(level, run))}</span>}
          <Money n={run.money} />
        </div>
      </header>

      <div className="toast" role="status">{toast && <p>{toast.text}</p>}</div>

      {free && !look && (
        <p className="goal"><b><Vi text={s.explore!.goal} furi={save.furi} /></b><span>Chạm vào sàn để đi, chạm vào đồ vật để xem. Bàn phím: ← → và E.</span></p>
      )}

      {look && (
        <main className="dock wideDock" key={look}>
          <section className="panel">
            {level.signs[look] ? (
              <><h2>{level.signs[look]!.title}</h2><p className="board"><Ja text={level.signs[look]!.ja} furi={save.furi} /></p><p className="soft"><Vi text={level.signs[look]!.narr} furi={save.furi} /></p></>
            ) : (
              <div className="shelf">
                {Object.entries(level.items).filter(([, i]) => i.spot === look).map(([id, i]) => {
                  const has = run.basket.includes(id);
                  return (
                    <article key={id} className={has ? 'has' : ''}>
                      <Art id={id} i={i} />
                      <h3><Ja text={i.name} furi={save.furi} /></h3>
                      <p className="label"><Ja text={i.label} furi={save.furi} /></p>
                      {i.price > 0 && <p className="price">{yen(i.price)}</p>}
                      <button className="btn" disabled={!has && !canAfford(level, run, i.price)} onClick={() => setRun(toggleItem(level, run, id))}>{i.price ? (has ? 'Trả lại kệ' : 'Cho vào giỏ') : has ? 'Bỏ chọn' : 'Chọn'}</button>
                    </article>
                  );
                })}
              </div>
            )}
            <button className="btn primary wide center" onClick={() => setLook(undefined)}>Đi tiếp</button>
          </section>
        </main>
      )}

      {!free && (
        <main className="dock" key={visit}>
          <section className="panel talk">
            {s.ja && (
              <div className="say">
                <b lang="ja" className="who">{s.speaker}</b>
                {text ? <p className="line"><Ja text={fill(s.ja)} furi={save.furi} /></p>
                  : <p className={`listen${talking ? ' on' : ''}`}><span className="bars" aria-hidden><i /><i /><i /><i /><i /></span>{talking ? 'Đang nói...' : 'Bạn nghe được gì?'}</p>}
                {hasVoice && (
                  <div className="ears">
                    <button className={`chip${run.replays ? ' warn' : ''}`} disabled={!canAfford(level, run, REPLAY_FEE)} onClick={() => { setRun(replay(level, run)); say(); }}>
                      Nghe lại, {yen(REPLAY_FEE)}{run.replays > 0 && !save.text && ' và giảm đánh giá'}
                    </button>
                    {!text && <button className="chip warn" disabled={!canAfford(level, run, SCRIPT_FEE)} onClick={() => setRun(showScript(level, run))}>Xem chữ, {yen(SCRIPT_FEE)} và giảm đánh giá</button>}
                  </div>
                )}
              </div>
            )}
            {s.narr && <p className="narr"><Vi text={s.narr} furi={save.furi} /></p>}
            {ch ? (
              <>
                <p className="prompt"><Vi text={ch.prompt} furi={save.furi} /></p>
                {level.timer && !talking && !save.text && hasVoice && <div className="clock" key={`${visit}-${run.replays}`} style={{ animationDuration: `${seconds(level.timer, ch)}s` }} onAnimationEnd={() => { setRun(tooSlow); setToast({ text: 'Quá giờ. Người ta đang chờ bạn trả lời.' }); }} />}
                {ch.template && <p className="cloze"><Ja text={ch.template} furi={save.furi} /></p>}
                {ch.type === 'order' && <OrderTiles ch={ch} furi={save.furi} onDone={ok => setRun(choose(level, run, ok ? 0 : 1))} />}
                {ch.type === 'form' && <FormSheet ch={ch} furi={save.furi} onDone={ok => setRun(choose(level, run, ok ? 0 : 1))} />}
                {['choice', 'cloze'].includes(ch.type) && <div className={ch.type === 'cloze' ? 'opts row' : 'opts'}>
                  {order.filter(i => !ch.options[i].spot).map(i => <button key={i} className="btn" onClick={() => setRun(choose(level, run, i))}><OptionText o={ch.options[i]} furi={save.furi} /></button>)}
                </div>}
                {spots.length > 0 && <p className="soft">{ch.options.some(o => !o.spot) ? 'Hoặc chạm' : 'Chạm'} vào đồ vật đang sáng trong cảnh.</p>}
                <div className="hints">
                  {ch.hints.slice(0, shown).map((h, i) => <p key={i}><Vi text={h} furi={save.furi} /></p>)}
                  {shown < ch.hints.length && <button className="link" onClick={() => { setShown(shown + 1); setRun(hint); }}>{shown ? 'Gợi ý thêm' : 'Gợi ý'} ({shown}/{ch.hints.length})</button>}
                </div>
              </>
            ) : <button className="btn primary wide center" autoFocus onClick={next}>{s.end ? 'Xem lại' : 'Tiếp tục'}</button>}
          </section>
        </main>
      )}
    </div>
  );
}

const LABEL = { good: 'Ổn', odd: 'Hiểu được, chưa tự nhiên', miss: 'Lệch ý' };

function Result(c: Common & { level: Level; run: Run }) {
  const { level, run, save, go } = c;
  const r = score(level, run);
  const total = basketTotal(level, run);
  const upcoming = levels[levels.indexOf(level) + 1];
  const fill = (t: string) => t.replace('[[goods]]', total.toLocaleString('en-US'));
  const other = run.startMoney - run.money - run.fees - (run.paid ? level.bill + total : 0);
  const lines: [string, number][] = [
    ['Tiền lúc đầu', run.startMoney], ...(level.bill && run.paid ? [[level.billLabel, -level.bill] as [string, number]] : []),
    ...(total && run.paid ? [['Đồ đã mua', -total] as [string, number]] : []),
    ...(other ? [['Khoản khác', -other] as [string, number]] : []),
    ...(run.fees ? [['Nghe lại, xem chữ', -run.fees] as [string, number]] : []),
    [`Lương hôm nay (${r.stars} sao)`, r.wage],
  ];
  return (
    <main className="page">
      <section className="panel center">
        <p className="big"><Stars n={r.stars} /></p>
        <h1>{r.main ? 'Bạn xoay xở được rồi!' : 'Lần này hơi trục trặc'}</h1>
        <div className="cols">
          <MissionList level={level} run={run} furi={save.furi} />
          <table><tbody>
            {lines.map(([k, v]) => <tr key={k}><td>{k}</td><td>{v < 0 ? '−' : ''}{yen(Math.abs(v))}</td></tr>)}
            <tr className="sum"><td>Còn lại</td><td>{yen(run.money + r.wage)}</td></tr>
          </tbody></table>
        </div>
        <p className="soft">
          {r.natural ? 'Xử lý rất tự nhiên.' : `Sao tự nhiên: ${r.slips} lần lệch ý, chọn nhầm hoặc quá giờ, ${run.hints} gợi ý (tổng tối đa 1), ${run.extra} lần nghe quá mức hoặc xem chữ (phải là 0).`}
          {run.extra >= 3 && r.main && ' Nghe quá mức từ 3 lần nên bị trừ thêm 1 sao.'}
        </p>
        {upcoming && r.stars > 0 && <button className="btn primary wide center" onClick={() => go({ name: 'play', level: upcoming })}>Màn tiếp theo: {upcoming.title}</button>}
        <button className="btn wide center" onClick={() => go({ name: 'play', level })}>Chơi lại</button>
        <button className="btn gold wide center" onClick={() => go({ name: 'title' })}>Về màn hình chính</button>
      </section>

      {run.basket.length > 0 && <h2>Bạn đã chọn gì</h2>}
      <div className="shelf plain">
        {run.basket.map(id => {
          const i = level.items[id];
          return (
            <article key={id} className="panel">
              <Art id={id} i={i} />
              <h3><Ja text={i.name} furi /></h3>
              <p className="label"><Ja text={i.label} furi /></p>
              <p className="soft">{i.vi}</p>
              <p><span className={`tag ${i.quality}`}>{i.quality === 'good' ? 'Đúng' : 'Chọn nhầm'}</span> <Vi text={i.why} furi /></p>
            </article>
          );
        })}
      </div>

      <h2>Chuyện vừa xảy ra</h2>
      {run.log.map((l, i) => {
        const s = level.scenes[l.scene], ch = s.challenge;
        if (!s.ja && !ch) return null;
        const o = l.option === null ? undefined : ch!.options[l.option];
        const better = !o || o.quality === 'good' || ['order', 'form'].includes(ch!.type) ? [] : ch!.options.filter(x => x.quality === 'good');
        return (
          <section key={i} className="panel review">
            {s.ja ? <><b lang="ja" className="who">{s.speaker}</b><p className="line"><Ja text={fill(s.ja)} furi /></p><p className="soft">{fill(s.vi!)}</p></> : <p className="soft"><Vi text={s.narr ?? ''} furi /></p>}
            {ch?.template && <p className="line"><Ja text={ch.template} furi /></p>}
            {ch?.type === 'order' && <p className="line"><Ja text={ch.tiles.join('')} furi /></p>}
            {ch?.type === 'form' && <table><tbody>{ch.fields.map(f => <tr key={f.label}><td><Ja text={f.label} furi /></td><td><Ja text={f.options[f.answer]} furi /></td></tr>)}</tbody></table>}
            {o && <>
              <p className="mine"><span className={`tag ${o.quality}`}>{LABEL[o.quality]}</span> <OptionText o={o} furi /></p>
              <p><Vi text={o.why} furi /></p>
            </>}
            {better.length > 0 && <div className="better"><b>Nên là</b>{better.map((x, k) => <p key={k}><OptionText o={x} furi /></p>)}</div>}
          </section>
        );
      })}

      <h2>Vừa lưu vào sổ tay</h2>
      <Notes level={level} ids={run.notes} />
      <p className="soft">Kỷ lục màn này: <Stars n={save.stars[level.id] ?? 0} /></p>
    </main>
  );
}

const KINDS = [['phrase', 'Câu mẫu'], ['vocab', 'Từ vựng'], ['life', 'Mẹo đời sống']] as const;

function Notes({ level, ids }: { level: Level; ids: string[] }) {
  return KINDS.map(([kind, name]) => {
    const list = ids.filter(id => level.notes[id]?.kind === kind);
    return list.length > 0 && (
      <section key={kind} className="panel">
        <h3>{name}</h3>
        <dl>
          {list.map(id => {
            const n = level.notes[id];
            return (
              <div key={id}>
                <dt>{kind === 'life' ? n.title : <Ja text={n.title} furi />}</dt>
                <dd><Vi text={n.body} furi />{n.source && <small> <a href={n.source} target="_blank" rel="noreferrer">Nguồn</a>, kiểm tra ngày {n.checkedAt!.split('-').reverse().join('/')}</small>}</dd>
              </div>
            );
          })}
        </dl>
      </section>
    );
  });
}

function Book({ save, go }: Common) {
  const have = levels.filter(l => save.notes[l.id]?.length);
  return (
    <main className="page">
      <h1>Sổ tay</h1>
      {have.length === 0 && <p>Chưa có gì. Chơi xong một màn, những câu bạn gặp sẽ nằm ở đây.</p>}
      {have.map(l => (
        <div key={l.id}>
          <h2>{l.title}</h2>
          <p className="soft">{save.notes[l.id].length}/{Object.keys(l.notes).length} mục. Rẽ hướng khác, xem kỹ cửa hàng để mở thêm.</p>
          <Notes level={l} ids={save.notes[l.id]} />
        </div>
      ))}
      <button className="btn wide center" onClick={() => go({ name: 'title' })}>Về màn hình chính</button>
    </main>
  );
}

const summary = (s: Save) => `${levels.filter((_, i) => passed(s, i)).length}/${levels.length} màn đã qua, ${levels.reduce((n, l) => n + (s.stars[l.id] ?? 0), 0)} sao, ${yen(s.money)}`;

function Backup({ save, update, go }: Common) {
  const code = useMemo(() => toCode(save), [save]);
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState<'ok' | 'fail'>();
  const [loaded, setLoaded] = useState(false);
  const found = input.trim() ? fromCode(input) : undefined;
  const copy = () => { (navigator.clipboard?.writeText(code) ?? Promise.reject()).then(() => setCopied('ok'), () => setCopied('fail')); };
  return (
    <main className="page">
      <h1>Chuyển tiến trình</h1>
      <p>Tiến trình chỉ nằm trong trình duyệt này. Sao chép mã ở đây rồi dán vào game trên máy khác, hoặc cất đi để phòng khi mất.</p>
      <section className="panel">
        <h2>Mã lưu của bạn</h2>
        <p className="soft">{summary(save)}</p>
        <textarea readOnly rows={3} value={code} aria-label="Mã lưu của bạn" onFocus={e => e.target.select()} />
        <button className="btn primary wide center" onClick={copy}>Sao chép mã</button>
        <p role="status">{copied === 'ok' && 'Đã sao chép.'}{copied === 'fail' && 'Trình duyệt không cho sao chép tự động. Hãy chạm vào ô mã rồi tự sao chép.'}</p>
      </section>
      <section className="panel">
        <h2>Nhập mã từ máy khác</h2>
        <textarea rows={3} value={input} aria-label="Dán mã vào đây" placeholder="Dán mã vào đây" spellCheck={false} onChange={e => { setInput(e.target.value); setLoaded(false); }} />
        {found && <p>Trong mã này có: <b>{summary(found)}</b>. Tiến trình hiện tại ({summary(save)}) sẽ bị thay thế.</p>}
        {!found && input.trim() && <p role="alert">Mã này không đúng hoặc bị thiếu. Hãy sao chép lại toàn bộ mã.</p>}
        <button className="btn primary wide center" disabled={!found} onClick={() => { update(found!); setInput(''); setLoaded(true); }}>Thay bằng tiến trình trong mã</button>
        <p role="status">{loaded && 'Đã nhập xong tiến trình.'}</p>
      </section>
      <button className="btn wide center" onClick={() => go({ name: 'title' })}>Về màn hình chính</button>
    </main>
  );
}
