import { DICT } from '../content/furigana';

/** Cú pháp furigana: {漢字|かな} */
export const plain = (s: string) => s.replace(/\{([^|}]+)\|[^}]+\}/g, '$1');

const words = new Map(DICT.trim().split(/\s+/).map(w => [plain(w), w]));
const longest = Math.max(1, ...[...words.keys()].map(k => k.length));

/** Tự thêm furigana theo từ điển (khớp từ dài nhất). Phần đã ghi {漢字|かな} thì giữ nguyên. */
export function ruby(text: string) {
  return text.split(/(\{[^|}]+\|[^}]+\})/).map((part, k) => {
    if (k % 2) return part;
    let out = '';
    for (let i = 0; i < part.length;) {
      let n = Math.min(longest, part.length - i);
      while (n > 0 && !words.has(part.slice(i, i + n))) n--;
      out += n ? words.get(part.slice(i, i + n)) : part[i];
      i += n || 1;
    }
    return out;
  }).join('');
}

const RUBY = /(\{[^|}]+\|[^}]+\})/;
const marks = (text: string, furi: boolean) => (furi ? ruby(text) : plain(text)).split(RUBY).map((p, i) => {
  const m = p.match(/^\{([^|}]+)\|([^}]+)\}$/);
  return m ? <ruby key={i} lang="ja">{m[1]}<rt>{m[2]}</rt></ruby> : p;
});

export function Ja({ text, furi }: { text: string; furi: boolean }) {
  return <span lang="ja" className="ja">{marks(text, furi)}</span>;
}

/** Câu tiếng Việt có lẫn chữ Nhật. */
export const Vi = ({ text, furi }: { text: string; furi: boolean }) => <>{marks(text, furi)}</>;
