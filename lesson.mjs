// @linked docs/specs/2026-12-06-first-steps-design.md · F1–F4.
export const DECK=Object.freeze({
 numbers:Object.freeze(Array.from({length:9},(_,i)=>i+1)),
 shapes:Object.freeze(['circle','square','triangle']),
 vowels:Object.freeze(['A','E','I','O','U']),
});
export function createLesson(mode,index=0) {
 const deck=DECK[mode];
 if(!Number.isInteger(index)||index<0||index>=deck.length)index=0;
 return {mode,index,target:deck[index],phase:'look',hint:true,matched:false,practiced:false};
}
export function choices(state,rng=Math.random){
 const other=state.index>0?DECK[state.mode][state.index-1]:'star';
 return rng()<.5?[state.target,other]:[other,state.target];
}
export function choose(s,pick){
 if(!['match','recall'].includes(s.phase)||s.matched) return null;
 if(pick===s.target){s.matched=true;return 'correct';}
 s.hint=true;return 'retry';
}
export function advance(s){
 if(s.phase==='look'){s.phase='match';return s.phase;}
 if(s.phase==='match'&&s.matched){s.phase='trace';return s.phase;}
 if(s.phase==='trace'&&s.practiced){s.phase='recall';s.hint=false;s.matched=false;return s.phase;}
 if(s.phase==='recall'&&s.matched){s.phase='complete';return s.phase;}
 return null;
}

export const progressKey=mode=>'toca-y-aprende:first-steps:'+mode;
export function resetProgress(storage){
 for(const mode of Object.keys(DECK))storage.removeItem(progressKey(mode));
}
