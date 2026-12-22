import { describe, expect, it } from 'vitest';
import { fromCode, toCode, type Save } from './store';

const save: Save = { stars: { '01-konbini': 3 }, notes: { '01-konbini': ['ghi chú có dấu', '温め'] }, furi: true, text: false, money: 12345 };
const code = (x: unknown) => toCode(x as Save);

describe('mã lưu', () => {
  it('xuất rồi nhập lại thì y nguyên, kể cả khi bị ngắt dòng', () => {
    expect(fromCode(toCode(save))).toEqual(save);
    expect(fromCode(` ${toCode(save).replace(/(.{20})/g, '$1\n')} `)).toEqual(save);
  });
  it('mã cũ còn mục mở khóa tất cả thì vẫn nhập được, nhưng mục đó bị bỏ', () => {
    expect(fromCode(code({ ...save, unlock: true }))).toEqual(save);
  });
  it('từ chối mã cụt, mã lạ và dữ liệu sai', () => {
    for (const c of ['', 'xin chào', 'JLG1.', 'JLG1.%%%', toCode(save).slice(0, -12), toCode(save).slice(5),
      code({}), code(null), code({ ...save, money: -5 }), code({ ...save, stars: { a: 99 } }), code({ ...save, notes: { a: 'x' } })])
      expect(fromCode(c), c).toBeUndefined();
  });
});
