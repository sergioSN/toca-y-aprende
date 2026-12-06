// @linked docs/specs/2026-12-06-mvp-design.md (TA-2, TA-3)
export const CHOICES = Object.freeze({
  shapes: ['circle','square','triangle'],
  numbers: Array.from({length:10},(_,i)=>i+1),
  vowels: ['A','E','I','O','U'],
});
function shuffle(values, rng) {
  const items = [...values];
  for(let i=items.length-1;i>0;i--) {
    const j = Math.floor(rng()*(i+1));
    [items[i],items[j]]=[items[j],items[i]];
  }
  return items;
}
export function question(mode, advanced, previous = null, rng = Math.random, seen = []) {
  const pool = mode === 'numbers' && !advanced ? CHOICES.numbers.slice(0,5) : CHOICES[mode];
  const fresh = pool.filter(x=>!seen.includes(x));
  const candidates = fresh.length ? fresh : pool.filter(x=>x!==previous);
  const target = candidates[Math.floor(rng()*candidates.length)];
  const alternatives = shuffle(pool.filter(x=>x!==target),rng).slice(0,advanced ? 2 : 1);
  return {target, options: shuffle([...alternatives,target],rng)};
}
export function round(mode, rng = Math.random) {
  const card = question(mode,false,null,rng);
  return {mode,rng,card,seen:[card.target],index:0,clean:0,hint:null,correct:false,done:false};
}
export function answer(state, selected) {
  if(state.done || state.correct || !state.card.options.includes(selected)) return null;
  if(selected!==state.card.target) { state.hint=selected; return 'retry'; }
  if(state.hint===null) state.clean++;
  state.correct=true;
  return 'correct';
}
export function next(state) {
  if(state.done || !state.correct) return false;
  if(++state.index===5) { state.done=true; return true; }
  state.card=question(state.mode,state.clean>=3,state.card.target,state.rng,state.seen);
  state.seen.push(state.card.target);
  state.hint=null;
  state.correct=false;
  return true;
}
