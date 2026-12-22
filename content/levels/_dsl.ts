import type { LevelInput } from '../../src/schema';

type SceneIn = LevelInput['scenes'][string];
type ChallengeIn = NonNullable<SceneIn['challenge']>;
type OptionIn = ChallengeIn['options'][number];
type PlaceIn = LevelInput['places'][string];
type PropIn = NonNullable<PlaceIn['props']>[number];
type NpcIn = NonNullable<PlaceIn['npcs']>[number];
type ItemIn = NonNullable<LevelInput['items']>[string];
type NoteIn = LevelInput['notes'][string];

/** Viết tắt để soạn màn. Lựa chọn bắt đầu bằng * là hành động (tiếng Việt), còn lại là câu tiếng Nhật. */
const opt = (quality: OptionIn['quality']) => (text: string, next: string, why: string, x: Partial<OptionIn> = {}): OptionIn =>
  ({ ...(text[0] === '*' ? { act: text.slice(1) } : { ja: text }), next, why, quality, ...x });
export const good = opt('good'), odd = opt('odd'), miss = opt('miss');

type CX = Partial<ChallengeIn>;
export const ask = (prompt: string, hints: string[], options: OptionIn[], x: CX = {}) => ({ challenge: { type: 'choice' as const, prompt, hints, options, ...x } });
export const cloze = (prompt: string, template: string, hints: string[], options: OptionIn[], x: CX = {}) => ({ challenge: { type: 'cloze' as const, prompt, template, hints, options, ...x } });
/** Mảnh câu cách nhau bằng dấu / */
export const order = (prompt: string, tiles: string, hints: string[], ok: OptionIn, bad: OptionIn) => ({ challenge: { type: 'order' as const, prompt, tiles: tiles.split('/'), hints, options: [ok, bad] } });
/** Mỗi ô: [nhãn, 'a/b/c', vị trí đúng] */
export const form = (prompt: string, fields: [string, string, number][], hints: string[], ok: OptionIn, bad: OptionIn) =>
  ({ challenge: { type: 'form' as const, prompt, fields: fields.map(([label, o, answer]) => ({ label, options: o.split('/'), answer })), hints, options: [ok, bad] } });

export const walk = (goal: string, exits: Record<string, string>, x: { shop?: boolean; need?: string; blocked?: Record<string, string> } = {}) =>
  ({ explore: { goal, shop: !!x.shop, blocked: x.blocked, exits: Object.entries(exits).map(([spot, next]) => ({ spot, next, needBasket: x.need })) } });

/** Cảnh có người nói. who = '' nếu không ai nói. */
export const scene = (bg: string, at: number, who: string, ja: string, vi: string, rest: Omit<SceneIn, 'bg' | 'at'>): SceneIn =>
  ({ bg, at, ...(who ? { speaker: who, ja, vi } : {}), ...rest });

export const prop = (p: PropIn['p'], x: number, t?: string, r: Partial<PropIn> = {}): PropIn => ({ p, x, t, ...r });
export const npc = (name: string, look: NpcIn['look'], x: number, r: Partial<NpcIn> = {}): NpcIn => ({ name, look, x, ...r });
export const item = (spot: string, art: string, c: string, t: string, name: string, label: string, vi: string, price: number, quality: ItemIn['quality'], why: string, x: Partial<ItemIn> = {}): ItemIn =>
  ({ spot, art, c, t, name, label, vi, price, quality, why, ...x });

export const phrase = (title: string, body: string): NoteIn => ({ kind: 'phrase', title, body });
export const vocab = (title: string, body: string): NoteIn => ({ kind: 'vocab', title, body });
export const life = (title: string, body: string, source: string): NoteIn => ({ kind: 'life', title, body, source, checkedAt: '2026-12-22' });
export const main = (id: string, text: string) => ({ id, text, main: true });
export const side = (id: string, text: string) => ({ id, text, main: false });
export const level = (l: LevelInput) => l;
