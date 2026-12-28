import { createMachine, state, transition, guard, reduce, interpret } from './robot3.mjs';

// Replay the bread order after the documented transfer of 20 flour.
// The move-only path is a comparison for the web case, not a second native run.
const recipe = { flour: 2, quantity: 6 };
const initial = () => ({
  mode: 'move', flour: 80, stock: 7, crafted: 0, inTransit: 0, delivered: 0
});
const isCraft = c => c.mode === 'craft';
const cost = recipe.flour * recipe.quantity;
const work = createMachine({
  plan: state(
    transition('choose', 'plan', guard((_, e) => ['move', 'craft'].includes(e.value)),
      reduce((c, e) => ({ ...c, mode: e.value }))),
    transition('assign', 'working', guard(c => isCraft(c) && c.flour >= cost)),
    transition('assign', 'carrying', guard(c => !isCraft(c) && c.stock >= recipe.quantity),
      reduce(c => ({ ...c, stock: c.stock - recipe.quantity, inTransit: recipe.quantity })))
  ),
  working: state(
    transition('talk', 'talking'),
    transition('handoff', 'carrying', guard(c => c.flour >= cost && !c.crafted),
      // The worker deposits the new bread, then the helper picks up only this batch.
      reduce(c => ({ ...c, flour: c.flour - cost, crafted: recipe.quantity, inTransit: recipe.quantity })))
  ),
  talking: state(transition('close', 'working')),
  carrying: state(
    transition('deliver', 'done', guard(c => c.inTransit === recipe.quantity && !c.delivered),
      reduce(c => ({ ...c, delivered: c.inTransit, inTransit: 0 })))
  ),
  done: state(transition('reload', 'checked')),
  checked: state()
}, initial);

export function campOrder() {
  let service = interpret(work, () => {});
  const read = () => ({ ...service.context, phase: service.machine.current });
  return { read, send(type, value) {
    if (type === 'reload' && service.machine.current === 'done') {
      const snapshot = JSON.parse(JSON.stringify(service.context));
      service = interpret(createMachine('done', work.states, () => snapshot), () => {});
    }
    service.send({ type, value });
    return read();
  } };
}
