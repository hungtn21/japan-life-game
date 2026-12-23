import { useEffect, useRef } from 'react';
import { levels } from '../content';
import type { Common } from './App';
import { SCENES } from './map-scenery';
import './map.css';

export const CHAPTERS = ['Những ngày đầu', 'Ổn định cuộc sống', 'Sinh hoạt hằng ngày', 'Thử thách người lớn',
  'Đi làm ở Nhật', 'Tiền bạc và giấy tờ', 'Sức khỏe và gia đình', 'Rắc rối đời thường', 'Bản lĩnh công sở', 'Sống lâu dài'];
const STEP = 176, HEAD = 168, FOOT = 30, TOP = 190;
const WAVE = [50, 74, 66, 34, 24];

/** Màn i nằm cách đáy bản đồ bao nhiêu px; mỗi chương chừa HEAD cho dải tên ở dưới. */
const yOf = (i: number) => FOOT + levels[i].chapter * HEAD + i * STEP;
const xOf = (i: number) => (levels[i].chapter % 2 ? WAVE[i % 5] : 100 - WAVE[i % 5]);
const height = yOf(levels.length - 1) + TOP;
/** Mép dưới của chương k (tính từ 0); chương đầu chạm đáy. */
const baseOf = (k: number) => { const first = levels.findIndex(l => l.chapter === k + 1); return k === 0 ? 0 : first < 0 ? height : yOf(first) - HEAD - 34; };

/** Đường uốn qua các màn a..b, trục y hướng xuống như SVG. */
function road(a: number, b: number) {
  const y = (i: number) => height - yOf(i);
  let d = `M${xOf(a)} ${y(a)}`;
  for (let i = a + 1; i <= b; i++) { const mid = (y(i - 1) + y(i)) / 2; d += ` C${xOf(i - 1)} ${mid} ${xOf(i)} ${mid} ${xOf(i)} ${y(i)}`; }
  return d;
}

const Star = ({ on }: { on: boolean }) => <svg viewBox="0 0 24 24" className={on ? 'on' : ''}><path d="M12 1.8 15.1 8.3 22.2 9.2 17 14.2 18.3 21.3 12 17.8 5.7 21.3 7 14.2 1.8 9.2 8.9 8.3z" /></svg>;
const Lock = () => <svg viewBox="0 0 24 24" className="lock"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" strokeWidth="3" /><rect x="4.5" y="10.5" width="15" height="11" rx="3" fill="currentColor" /></svg>;

export function LevelMap({ save, go }: Common) {
  const here = useRef<HTMLButtonElement>(null);
  const starsOf = (i: number) => save.stars[levels[i].id] ?? 0;
  const total = levels.reduce((n, _, i) => n + starsOf(i), 0);
  const next = levels.findIndex((_, i) => !starsOf(i));
  const cur = next < 0 ? levels.length - 1 : next;
  useEffect(() => { here.current?.scrollIntoView({ block: 'center' }); }, []);

  return (
    <main className="saga">
      <header className="saga-bar">
        <button className="pill" onClick={() => go({ name: 'title' })}>Quay lại</button>
        <span className="saga-stat" aria-label={`${total} trên ${levels.length * 3} sao`}><Star on />{total}/{levels.length * 3}</span>
        <span className="saga-stat" aria-label={`Tiền: ${save.money} yên`}><i aria-hidden>¥</i>{save.money.toLocaleString('en-US')}</span>
      </header>
      <h1 className="sr">Chọn màn</h1>
      <div className="saga-world" style={{ height }}>
        {CHAPTERS.map((_, k) => (
          <div key={k} className={`zone zone-${k + 1}`} style={{ bottom: baseOf(k), height: (k + 1 < CHAPTERS.length ? baseOf(k + 1) : height) - baseOf(k) }} aria-hidden>
            <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice">{SCENES[k]}</svg>
            {k > 0 && <i className="fluff" />}
          </div>
        ))}
        <div className="trail">
          <svg viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" aria-hidden>
            <path className="edge-line" d={road(0, levels.length - 1)} /><path className="base-line" d={road(0, levels.length - 1)} />
            {cur > 0 && <path className="done-line" d={road(0, cur)} />}<path className="dash-line" d={road(0, levels.length - 1)} />
          </svg>
          {CHAPTERS.map((name, k) => {
            const list = levels.map((l, i) => [l, i] as const).filter(([l]) => l.chapter === k + 1);
            return (
              <section key={name} aria-labelledby={`chuong-${k}`}>
                <h2 id={`chuong-${k}`} className={`ribbon ribbon-${k + 1}`} style={{ bottom: yOf(list[0][1]) - HEAD }}><small>Chương {k + 1}</small>{name}</h2>
                {list.map(([l, i]) => {
                  const n = starsOf(i), open = i <= cur || n > 0, now = i === cur;
                  return (
                    <button key={l.id} ref={now ? here : undefined} disabled={!open} aria-current={now ? 'step' : undefined}
                      aria-label={`Màn ${i + 1}: ${l.title}. ${!open ? 'Chưa mở' : `${n} trên 3 sao`}`}
                      className={`node candy-${i % 5}${now ? ' now' : ''}`} style={{ left: `${xOf(i)}%`, bottom: yOf(i) }} onClick={() => go({ name: 'play', level: l })}>
                      {now && <span className="here" aria-hidden>{next < 0 ? 'Xong' : 'Chơi'}</span>}
                      <span className="gem">{open ? i + 1 : <Lock />}</span>
                      {open && !(now && !n) && <span className="node-stars" aria-hidden>{[1, 2, 3].map(s => <Star key={s} on={s <= n} />)}</span>}
                      <span className="node-name">{l.title}<small lang="ja">{l.titleJa}</small></span>
                    </button>
                  );
                })}
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
