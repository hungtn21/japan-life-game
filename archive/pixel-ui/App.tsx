import { useEffect, useMemo, useState } from 'react';
import raw from '../content/levels/01-konbini.json';
import { advance, choose, score, startRun, type Run } from './engine';
import { Ja, plain } from './ja';
import { levelSchema, type Level, type Option } from './schema';
import { hush, speak, useHasJaVoice } from './speech';
import { Stage } from './Stage';
import { load, persist, type Save } from './store';

const levels: Level[] = [levelSchema.parse(raw)];
type Screen = { name: 'title' } | { name: 'play'; level: Level } | { name: 'result'; level: Level; run: Run } | { name: 'book' };
type Common = { save: Save; update: (p: Partial<Save>) => void; go: (s: Screen) => void };

const Stars = ({ n }: { n: number }) => <span className="stars" role="img" aria-label={`${n} trên 3 sao`}>{'★'.repeat(n)}<i>{'★'.repeat(3 - n)}</i></span>;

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
    <main>
      {screen.name === 'title' && <Title {...common} />}
      {screen.name === 'play' && <Play {...common} level={screen.level} />}
      {screen.name === 'result' && <Result {...common} level={screen.level} run={screen.run} />}
      {screen.name === 'book' && <Book {...common} />}
    </main>
  );
}

function Settings({ save, update }: Common) {
  const hasVoice = useHasJaVoice();
  return (
    <div className="settings">
      <button className="toggle" aria-pressed={save.furi} onClick={() => update({ furi: !save.furi })}>Furigana: {save.furi ? 'bật' : 'tắt'}</button>
      {hasVoice && <button className="toggle" aria-pressed={save.voice} onClick={() => { hush(); update({ voice: !save.voice }); }}>Giọng đọc: {save.voice ? 'bật' : 'tắt'}</button>}
    </div>
  );
}

function Title(c: Common) {
  const count = Object.values(c.save.notes).flat().length;
  return (
    <>
      <Stage bg="street" at="door" label="Cửa hàng tiện lợi sáng đèn trong đêm" />
      <h1 lang="ja" className="ja">日本生活クエスト</h1>
      <p className="lead">Sống thử một ngày ở Nhật. Cứ va vấp trước, hiểu ra sau.</p>
      {levels.map(l => (
        <button key={l.id} className="btn primary wide" onClick={() => c.go({ name: 'play', level: l })}>
          <span>Màn 1: {l.title}</span><Stars n={c.save.stars[l.id] ?? 0} />
        </button>
      ))}
      <button className="btn wide" onClick={() => c.go({ name: 'book' })}><span>Sổ tay</span><span>{count} mục</span></button>
      <Settings {...c} />
    </>
  );
}

const shuffle = (n: number) => {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

function OptionText({ o, furi }: { o: Option; furi: boolean }) {
  return o.ja ? <Ja text={o.ja} furi={furi} /> : <>{o.act}</>;
}

function Play(c: Common & { level: Level }) {
  const { level, save, go } = c;
  const [run, setRun] = useState(() => startRun(level));
  const [begun, setBegun] = useState(false);
  const [hints, setHints] = useState(0);
  // run đổi ở mỗi bước, nên quay lại cùng một cảnh cũng trộn lại đáp án
  const s = level.scenes[run.scene];
  const ch = s.challenge;
  const order = useMemo(() => shuffle(ch?.options.length ?? 0), [run]);

  useEffect(() => {
    if (begun && save.voice && s.ja) speak(plain(s.ja));
  }, [run, begun]);

  const pick = (i: number) => { setRun(choose(level, run, i, hints)); setHints(0); };
  const next = () => {
    const r = advance(level, run);
    if (!r.ended) { setRun(r); return; }
    const { stars } = score(level, r);
    c.update({
      stars: { ...save.stars, [level.id]: Math.max(stars, save.stars[level.id] ?? 0) },
      notes: { ...save.notes, [level.id]: [...new Set([...(save.notes[level.id] ?? []), ...r.notes])] },
    });
    go({ name: 'result', level, run: r });
  };

  if (!begun) return (
    <>
      <Stage bg="street" at="counter" label="Trước cửa conbini" />
      <section className="panel">
        <h2>{level.title}</h2>
        <p>{level.intro}</p>
        <ul className="missions">{level.missions.map(m => <li key={m.id}>{m.text}{!m.main && <em> (phụ)</em>}</li>)}</ul>
        <button className="btn primary wide" autoFocus onClick={() => setBegun(true)}>Vào cửa hàng</button>
      </section>
      <Settings {...c} />
      <button className="link" onClick={() => go({ name: 'title' })}>Về màn hình chính</button>
    </>
  );

  const speaker = !s.ja ? undefined : s.speaker === '店員' ? 'clerk' : 'other';
  return (
    <>
      <Stage bg={s.bg} at={s.at} speaker={speaker} prop={s.prop} goods={s.at === 'counter'} queue={s.at === 'queue'} label={s.bg === 'store' ? 'Bên trong conbini' : 'Phòng trọ của bạn'} />
      <ul className="missions bar" aria-label="Nhiệm vụ">
        {level.missions.map(m => <li key={m.id} className={run.done.includes(m.id) ? 'done' : ''}>{m.text}</li>)}
      </ul>
      <section className="panel" key={run.log.length + run.scene} aria-live="polite">
        {s.narr && <p className="narr">{s.narr}</p>}
        {s.ja && (
          <div className="say">
            <b lang="ja" className="ja">{s.speaker}</b>
            <p><Ja text={s.ja} furi={save.furi} /></p>
            {save.voice && <Replay text={s.ja} />}
          </div>
        )}
        {ch ? (
          <>
            <p className="prompt">{ch.prompt}</p>
            {ch.template && <p className="cloze"><Ja text={ch.template} furi={save.furi} /></p>}
            <div className={ch.type === 'cloze' ? 'opts row' : 'opts'}>
              {order.map(i => <button key={i} className="btn" onClick={() => pick(i)}><OptionText o={ch.options[i]} furi={save.furi} /></button>)}
            </div>
            <div className="hints">
              {ch.hints.slice(0, hints).map((h, i) => <p key={i}>{h}</p>)}
              {hints < 3 && <button className="link" onClick={() => setHints(hints + 1)}>{hints ? 'Gợi ý thêm' : 'Gợi ý'} ({hints}/3)</button>}
            </div>
          </>
        ) : <button className="btn primary wide" autoFocus onClick={next}>{s.end ? 'Xem lại buổi tối nay' : 'Tiếp tục'}</button>}
      </section>
      <Settings {...c} />
      <button className="link" onClick={() => go({ name: 'title' })}>Bỏ dở, về màn hình chính</button>
    </>
  );
}

function Replay({ text }: { text: string }) {
  return useHasJaVoice() ? <button className="link" onClick={() => speak(plain(text))}>Nghe lại</button> : null;
}

const LABEL = { good: 'Ổn', odd: 'Hiểu được, chưa tự nhiên', miss: 'Lệch ý' };

function Result(c: Common & { level: Level; run: Run }) {
  const { level, run, save, go } = c;
  const r = score(level, run);
  return (
    <>
      <section className="panel center">
        <h2>{r.main ? 'Bạn xoay xở được rồi!' : 'Tối nay hơi trục trặc'}</h2>
        <p className="big"><Stars n={r.stars} /></p>
        <ul className="missions">
          {level.missions.map(m => <li key={m.id} className={run.done.includes(m.id) ? 'done' : ''}>{m.text}{!m.main && <em> (phụ)</em>}</li>)}
        </ul>
        <p className="narr">{r.slips} lần lệch ý, {r.hints} gợi ý. {r.natural ? 'Rất tự nhiên.' : 'Tối đa 1 lần lệch và 1 gợi ý để lấy sao tự nhiên.'}</p>
      </section>

      <h2>Chuyện vừa xảy ra</h2>
      {run.log.map((l, i) => {
        const s = level.scenes[l.scene], ch = s.challenge!, o = ch.options[l.option];
        const better = o.quality === 'good' ? [] : ch.options.filter(x => x.quality === 'good');
        return (
          <section key={i} className={`panel review ${o.quality}`}>
            {s.ja ? <><p><Ja text={s.ja} furi /></p><p className="narr">{s.vi}</p></> : <p className="narr">{s.narr}</p>}
            {ch.template && <p><Ja text={ch.template} furi /></p>}
            <p className="mine"><b>Bạn chọn:</b> <OptionText o={o} furi /> <span className="tag">{LABEL[o.quality]}</span></p>
            <p>{o.why}</p>
            {better.length > 0 && <div className="better"><b>Nên là:</b>{better.map((x, k) => <p key={k}><OptionText o={x} furi /></p>)}</div>}
          </section>
        );
      })}

      <h2>Vừa lưu vào sổ tay</h2>
      <Notes level={level} ids={run.notes} />
      <button className="btn primary wide" onClick={() => go({ name: 'play', level })}>Chơi lại</button>
      <button className="btn wide" onClick={() => go({ name: 'title' })}>Về màn hình chính</button>
      <p className="narr">Kỷ lục màn này: <Stars n={save.stars[level.id] ?? 0} /></p>
    </>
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
                <dd>{n.body}{n.source && <small> <a href={n.source} target="_blank" rel="noreferrer">Nguồn</a>, kiểm tra ngày {n.checkedAt!.split('-').reverse().join('/')}</small>}</dd>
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
    <>
      <h1>Sổ tay</h1>
      {have.length === 0 && <p className="lead">Chưa có gì. Chơi xong một màn, những câu bạn gặp sẽ nằm ở đây.</p>}
      {have.map(l => (
        <div key={l.id}>
          <h2>{l.title}</h2>
          <p className="narr">{save.notes[l.id].length}/{Object.keys(l.notes).length} mục. Rẽ hướng khác để mở thêm.</p>
          <Notes level={l} ids={save.notes[l.id]} />
        </div>
      ))}
      <button className="btn wide" onClick={() => go({ name: 'title' })}>Về màn hình chính</button>
    </>
  );
}
