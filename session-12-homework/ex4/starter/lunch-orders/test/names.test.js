const test = require('node:test');
const assert = require('node:assert');
const { sameName } = require('../src/names');

test('sameName bỏ khoảng trắng, không phân biệt hoa thường', () => {
  assert.ok(sameName('bình ', 'Bình'));
  assert.ok(sameName('Bình'.normalize('NFD'), 'Bình'));
  assert.ok(!sameName('Hà', 'Ha'));
});
