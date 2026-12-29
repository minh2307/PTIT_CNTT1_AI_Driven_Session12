const test = require('node:test');
const assert = require('node:assert');
const { billLines } = require('../src/bill');

// Test cốt lõi của Task 2, viết tay theo R5 và tiêu chí 1–4 của docs/specs/lunch-split.md.

test('billLines: ngày có người đặt hai món và người ứng có đặt (tiêu chí 1)', () => {
  const shares = [
    { name: 'Linh', amount: 42000 },
    { name: 'Nam', amount: 47000 },
    { name: 'Bình', amount: 52000 },
    { name: 'Hà', amount: 37000 },
  ];
  assert.deepStrictEqual(billLines('10/12/2026', shares, 25000, 'Nam'), [
    'Cơm trưa 10/12/2026 (ship 25.000 đ, Nam ứng tiền)',
    '- Linh: 42.000 đ',
    '- Nam: 47.000 đ (người ứng)',
    '- Bình: 52.000 đ',
    '- Hà: 37.000 đ',
    'Cần thu: 131.000 đ từ 3 người',
  ]);
});

test('billLines: người ứng không đặt món thì thu đủ từ mọi người (tiêu chí 2)', () => {
  const shares = [
    { name: 'Nam', amount: 58000 },
    { name: 'Hà', amount: 38000 },
  ];
  assert.deepStrictEqual(billLines('08/12/2026', shares, 15000, 'Linh'), [
    'Cơm trưa 08/12/2026 (ship 15.000 đ, Linh ứng tiền)',
    '- Nam: 58.000 đ',
    '- Hà: 38.000 đ',
    'Cần thu: 96.000 đ từ 2 người',
  ]);
});

test('billLines: ngày miễn ship (tiêu chí 3)', () => {
  const shares = [
    { name: 'Linh', amount: 35000 },
    { name: 'Bình', amount: 40000 },
  ];
  assert.deepStrictEqual(billLines('09/12/2026', shares, 0, 'Bình'), [
    'Cơm trưa 09/12/2026 (ship 0 đ, Bình ứng tiền)',
    '- Linh: 35.000 đ',
    '- Bình: 40.000 đ (người ứng)',
    'Cần thu: 35.000 đ từ 1 người',
  ]);
});

test('billLines: ngày không ai đặt (tiêu chí 4)', () => {
  assert.deepStrictEqual(billLines('11/12/2026', [], 0, null), [
    'Cơm trưa 11/12/2026: chưa có ai đặt.',
  ]);
});
