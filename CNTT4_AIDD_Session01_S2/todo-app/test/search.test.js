const test = require('node:test');
const assert = require('node:assert');
const { tasks } = require('../src/tasks');
const { searchByTitle } = require('../src/filters');

test('tìm việc theo chữ trong tên không phân biệt hoa thường và không đổi danh sách gốc', () => {
  const ids = list => list.map(t => t.id).join(',');
  assert.strictEqual(ids(searchByTitle(tasks, 'BÁO CÁO')), 'T1');
  assert.strictEqual(ids(searchByTitle(tasks, '  họp ')), 'T2');
  assert.strictEqual(ids(searchByTitle(tasks, '')), '');
  assert.strictEqual(tasks.length, 3);
});
