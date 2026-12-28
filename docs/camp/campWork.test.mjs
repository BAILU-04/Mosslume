import { test } from 'node:test';
import assert from 'node:assert/strict';
import { campOrder } from './campWork.mjs';

test('a transfer of existing stock cannot satisfy a craft order', () => {
  const { send } = campOrder();
  send('assign');
  send('choose', 'craft');
  assert.deepEqual(send('deliver'), {
    mode:'move', flour:80, stock:1, crafted:0, inTransit:0, delivered:6, phase:'done'
  });
});

test('a conversation suspends the handoff and keeps the assigned order', () => {
  const { send } = campOrder();
  send('choose','craft');
  send('assign');
  const held = send('talk');
  assert.equal(held.phase,'talking');
  for (const action of ['deliver','assign','handoff','reload']) assert.deepEqual(send(action),held);
  send('close');
  const packed = send('handoff');
  assert.equal(packed.inTransit,6);
  assert.equal(packed.delivered,0);
  assert.deepEqual(send('handoff'),packed);
});

test('the six new loaves are delivered once and seven existing loaves remain', () => {
  const { send } = campOrder();
  send('choose','craft');
  for (const action of ['assign','handoff','deliver']) send(action);
  const final = send('reload');
  assert.deepEqual(final, {
    mode:'craft', flour:68, stock:7, crafted:6, inTransit:0, delivered:6, phase:'checked'
  });
  for (const action of ['reload','assign','handoff','deliver']) assert.deepEqual(send(action),final);
});
