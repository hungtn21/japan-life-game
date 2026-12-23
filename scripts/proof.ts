/** In các câu tiếng Nhật kèm cách đọc để soát furigana: npm run proof 21 22 */
import { levels } from '../content';
import { ruby } from '../src/ja';

const want = process.argv.slice(2);
let chapter = 1;
const show = (t?: string) => t && /[一-龯々]/.test(t) && console.log('  ' + ruby(t, chapter).replace(/\{([^|}]+)\|([^}]+)\}/g, '$1($2)').replace(/\n/g, ' / '));
for (const l of levels.filter(x => want.some(n => x.id.startsWith(n)))) {
  chapter = l.chapter;
  console.log(`\n# ${l.id}`);
  [l.titleJa, l.intro, ...l.missions.map(m => m.text)].forEach(show);
  for (const s of Object.values(l.scenes)) {
    const c = s.challenge;
    [s.ja, s.narr, s.explore?.goal, c?.prompt, c?.template, c?.tiles.join('／'), ...(c?.fields.map(f => `${f.label}：${f.options.join('／')}`) ?? []), ...(c?.options.flatMap(o => [o.ja, o.act, o.why]) ?? [])].forEach(show);
  }
  [...Object.values(l.items).flatMap(i => [i.name, i.label, i.why]), ...Object.values(l.signs).flatMap(s => [s.ja, s.narr]), ...Object.values(l.notes).flatMap(n => [n.title, n.body])].forEach(show);
}
