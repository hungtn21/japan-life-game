import { z } from 'zod';
import { START_MONEY } from './engine';

export type Save = {
  stars: Record<string, number>;
  notes: Record<string, string[]>;
  furi: boolean;
  /** Luôn hiện chữ thay vì phải nghe. */
  text: boolean;
  /** Mở khóa mọi màn. */
  unlock: boolean;
  money: number;
};

const KEY = 'jlg.save.v1';
const empty: Save = { stars: {}, notes: {}, furi: false, text: false, unlock: false, money: START_MONEY };

export function load(): Save {
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') };
  } catch {
    return empty;
  }
}

export function persist(s: Save) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* trình duyệt chặn lưu trữ: vẫn chơi được, chỉ không lưu */
  }
}

const PREFIX = 'JLG1.';
const saveSchema = z.object({
  stars: z.record(z.number().int().min(0).max(3)),
  notes: z.record(z.array(z.string())),
  furi: z.boolean(), text: z.boolean(), unlock: z.boolean(),
  money: z.number().int().min(0).max(1e9),
});

/** Mã lưu: tiền tố + JSON dạng base64, chỉ gồm ký tự ASCII nên dán qua tin nhắn được. */
export const toCode = (s: Save) => PREFIX + btoa(Array.from(new TextEncoder().encode(JSON.stringify(s)), b => String.fromCharCode(b)).join(''));

/** Trả về undefined nếu mã sai hoặc bị thiếu. */
export function fromCode(code: string): Save | undefined {
  const c = code.replace(/\s/g, '');
  if (!c.startsWith(PREFIX)) return undefined;
  try {
    const json = new TextDecoder().decode(Uint8Array.from(atob(c.slice(PREFIX.length)), x => x.charCodeAt(0)));
    return saveSchema.safeParse(JSON.parse(json)).data;
  } catch {
    return undefined;
  }
}
