const test = require('node:test');
const assert = require('node:assert');
const { loadOrders, loadDays, ordersOfDay, dayInfo } = require('../src/orders');
const { orderLines } = require('../src/report');

test('đơn cơm ngày 09/12/2026 trên sổ thật', () => {
  const lines = orderLines('09/12/2026', ordersOfDay(loadOrders(), '2026-12-09'), dayInfo(loadDays(), '2026-12-09'));
  assert.deepStrictEqual(lines, [
    'Đơn cơm 09/12/2026: 2 món, ship 0 đ (Bình ứng)',
    '- Linh: Cơm gà xối mỡ 35.000 đ',
    '- Bình: Cơm rang dưa bò 40.000 đ',
  ]);
});
