const test = require('node:test');
const assert = require('node:assert');
const { money } = require('../src/money');

test('money nhóm ba chữ số bằng dấu chấm', () => {
  assert.strictEqual(money(35000), '35.000 đ');
  assert.strictEqual(money(0), '0 đ');
  assert.strictEqual(money(1250000), '1.250.000 đ');
});
