const test = require('node:test');
const assert = require('node:assert');
const { parseDate } = require('../src/date');

test('parseDate đọc ngày đúng dạng', () => {
  assert.deepStrictEqual(parseDate('2026-12-10'), { key: '2026-12-10', label: '10/12/2026' });
});

test('parseDate trả null khi sai dạng hoặc ngày không có thật', () => {
  for (const s of ['2026-12-32', '2026-13-01', '2026-02-30', '10/12/2026', '2026-12-1', '', 'abc']) {
    assert.strictEqual(parseDate(s), null, s);
  }
});
