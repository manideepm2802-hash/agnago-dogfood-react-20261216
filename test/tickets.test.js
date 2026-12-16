const test = require('node:test');
const assert = require('node:assert/strict');
const { listTickets } = require('../lib/tickets');

test('lists tickets', () => {
  const items = [{ id: '1', title: 'Printer jam', status: 'open' }];
  assert.equal(listTickets(items).length, 1);
});
