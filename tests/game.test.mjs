import test from 'node:test';
import assert from 'node:assert/strict';
import { CHOICES, round, answer, next, question } from '../game.mjs';
const seed = () => { let n = 7; return () => (n = (n * 16807) % 2147483647) / 2147483647; };
for (const mode of Object.keys(CHOICES)) {
  test(mode + ': dos opciones y elección correcta única', () => {
    const s = round(mode, seed());
    assert.equal(s.card.options.length, 2);
    assert.equal(s.card.options.filter(x => x === s.card.target).length, 1);
  });
}
test('error: mismo modelo y opciones; no resta ni avanza', () => {
  const s = round('numbers', seed());
  const old = s.card;
  assert.equal(answer(s, old.options.find(x => x !== old.target)), 'retry');
  assert.equal(s.card, old);
  assert.equal(s.index, 0);
  assert.equal(next(s), false);
  assert.equal(answer(s, old.target), 'correct');
  assert.equal(answer(s, old.target), null);
  assert.equal(s.clean, 0);
});
test('números: 1–5 primero; incluye 10 cuando se amplía; ronda de cinco', () => {
  const s = round('numbers', seed());
  for (let i=0;i<5;i++) {
    assert.equal(s.index,i);
    assert.ok(s.card.target <= (i < 3 ? 5 : 10));
    assert.equal(s.card.options.length, i < 3 ? 2 : 3);
    answer(s,s.card.target);
    next(s);
  }
  assert.equal(s.done,true);
  assert.equal(next(s),false);
  assert.ok(Array.from({length:50},(_,i)=>question('numbers',true,null,()=>i/50).target).includes(10));
});
test('vocales: se cubren las cinco antes de repetir', () => {
  const s = round('vowels',seed()), seen = [];
  for(let i=0;i<5;i++) {seen.push(s.card.target); answer(s,s.card.target); next(s);}
  assert.deepEqual(seen.sort(), ['A','E','I','O','U']);
});
