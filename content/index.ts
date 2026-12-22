import { levelSchema, type Level } from '../src/schema';

const files = import.meta.glob<{ default: unknown }>(['./levels/*.json', './levels/[0-9]*.ts'], { eager: true });

/** Thứ tự màn theo số đầu tên file. */
export const levels: Level[] = Object.keys(files).sort().map(f => {
  const r = levelSchema.safeParse(files[f].default);
  if (!r.success) throw new Error(`${f}: ${r.error.issues.map(i => `${i.path.join('.')} ${i.message}`).join('; ')}`);
  return r.data;
});
