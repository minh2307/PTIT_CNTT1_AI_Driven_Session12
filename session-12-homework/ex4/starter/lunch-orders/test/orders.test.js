const test = require('node:test');
const assert = require('node:assert');
const { loadOrders, loadDays, ordersOfDay, dayInfo } = require('../src/orders');

test('ngày 10/12/2026 trong sổ thật có 5 món, ship 25.000 đ, Nam ứng', () => {
  assert.strictEqual(ordersOfDay(loadOrders(), '2026-12-10').length, 5);
  assert.deepStrictEqual(dayInfo(loadDays(), '2026-12-10'), { date: '2026-12-10', ship: 25000, payer: 'Nam' });
});
