import { createContext, useContext } from 'react';
import { DICT } from '../content/furigana';

/** Cú pháp furigana: {漢字|かな} */
export const plain = (s: string) => s.replace(/\{([^|}]+)\|[^}]+\}/g, '$1');

const extra = import.meta.glob<string>('../content/furigana-extra/*.ts', { eager: true, import: 'default' });
/** Từ điển gốc và phần thêm từ chương 5; hai nơi ghi khác nhau thì test báo lỗi. */
export const dictWords = [DICT, ...Object.keys(extra).sort().map(k => extra[k])].flatMap(d => d.trim().split(/\s+/)).filter(Boolean);
const table = (list: string[]) => new Map(list.map(w => [plain(w), w]));
const longestOf = (d: Map<string, string>) => Math.max(1, ...[...d.keys()].map(k => k.length));
const base = table(DICT.trim().split(/\s+/)), full = table(dictWords);
const baseLongest = longestOf(base), fullLongest = longestOf(full);

/** Chương đang đọc. Chương 1–4 chỉ dùng từ điển gốc, để từ ghép thêm sau này không làm lệch cách đọc đã soát. */
export const Chapter = createContext(1);

/** Tự thêm furigana theo từ điển (khớp từ dài nhất). Phần đã ghi {漢字|かな} thì giữ nguyên. */
export function ruby(text: string, chapter: number) {
  const [words, longest] = chapter < 5 ? [base, baseLongest] : [full, fullLongest];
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
const marks = (text: string, furi: boolean, chapter: number) => (furi ? ruby(text, chapter) : plain(text)).split(RUBY).map((p, i) => {
  const m = p.match(/^\{([^|}]+)\|([^}]+)\}$/);
  return m ? <ruby key={i} lang="ja">{m[1]}<rt>{m[2]}</rt></ruby> : p;
});

export function Ja({ text, furi }: { text: string; furi: boolean }) {
  return <span lang="ja" className="ja">{marks(text, furi, useContext(Chapter))}</span>;
}

/** Câu tiếng Việt có lẫn chữ Nhật. */
export const Vi = ({ text, furi }: { text: string; furi: boolean }) => <>{marks(text, furi, useContext(Chapter))}</>;
