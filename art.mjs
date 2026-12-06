// Original line drawings; no external font, emoji assets or network.
const frame = (body, viewBox='0 0 80 80') =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+viewBox+'" aria-hidden="true" focusable="false" stroke="#302643" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>';
const inside = {
  circle:'<circle cx="40" cy="40" r="28"/>',
  square:'<rect x="14" y="14" width="52" height="52" rx="2"/>',
  triangle:'<path d="M40 11 72 66H8Z"/>',
};
export function shape(key, outline=false) {
  return frame('<g fill="'+(outline ? 'none' : '#f7ba55')+'">'+inside[key]+'</g>');
}
export const apple = frame('<path fill="#ed745d" d="M41 32C27 16 8 26 10 46c1 16 12 27 21 24l9-4 9 4c9 3 20-8 21-24 2-20-17-30-29-14Z"/><path fill="none" d="M40 32q-3-15 3-22"/><path fill="#85c372" d="M44 21q4-14 19-9-5 12-19 9Z"/><path fill="none" stroke="#fff4dd" d="M20 43q0-5 4-8"/>');
export const example = {
  A: frame('<path fill="#99c9f4" d="M8 48 69 14q5-2 4 5L53 72l-10-24-21 11Z"/><path fill="none" d="m43 48 24-27M13 68l13-8"/>'),
  E: frame('<path fill="#afd2dd" d="M49 58H22C2 58 6 29 21 24c8-16 30-17 42-5 19 2 17 30 3 38l4 4c-9 10-19 5-21-3Z"/><path fill="#d9e8ef" d="M27 27c-11 0-13 13-7 19 8 7 19-1 16-11"/><circle cx="56" cy="28" r="1.7" fill="#302643"/><path fill="#fffdf6" d="m55 44 14-1-12 9ZM29 59v10h12V58"/>'),
  I: frame('<path fill="#9dd9ef" d="M6 57q12-8 23 0 14-8 26 0 11-7 19 0v12H6Z"/><path d="M13 56q16-14 30-13 12 0 23 13Z" fill="#ffdc8a"/><path fill="#cc8a52" d="M32 46q1-15 8-28l6 1q-5 12-4 26Z"/><path fill="#91c879" d="M41 21Q26 9 20 23q9-2 17 1-13 3-12 13 8-6 15-10 4 2 9 9 4-10-3-13 9-2 16 1-6-14-20-3Z"/>'),
  O: frame('<circle cx="20" cy="19" r="12" fill="#c68e5c"/><circle cx="60" cy="19" r="12" fill="#c68e5c"/><ellipse cx="40" cy="44" rx="32" ry="28" fill="#dba16b"/><ellipse cx="40" cy="53" rx="15" ry="12" fill="#ffe4ba"/><path d="m37 51 3 3 3-3Z" fill="#302643"/><path d="M27 39h1m24 0h1" stroke-width="5"/>'),
  U: frame('<path d="M39 22q4-14 17-16" fill="none"/><path d="M43 19q8-11 21-5-7 10-21 5Z" fill="#89c28b"/><g fill="#b79be2"><circle cx="26" cy="35" r="12"/><circle cx="52" cy="35" r="12"/><circle cx="20" cy="53" r="10"/><circle cx="56" cy="53" r="10"/><circle cx="38" cy="50" r="12"/><circle cx="38" cy="66" r="10"/></g>'),
};
const stack = frame('<path d="M9 49 32 12l23 37Z" fill="#ff9c73"/><rect x="21" y="39" width="31" height="31" rx="3" fill="#c9a7df"/><circle cx="55" cy="52" r="19" fill="#85d4be"/>');
export const doors = {shapes:stack,numbers:apple,vowels:frame('<rect x="8" y="9" width="64" height="62" rx="14" fill="#fffdf6"/><path d="m22 56 18-34 18 34m-29-11h22" stroke="#50247d" stroke-width="6" fill="none"/>')};
export const homeIcon = frame('<path d="m9 37 31-25 31 25M17 33v35h46V33M34 68V50h12v18" stroke-width="5" fill="none"/>');
export const speaker = frame('<path d="M12 32h14l17-14v44L26 48H12Z" fill="#c9a7df"/><path d="M53 28a16 16 0 0 1 0 24m7-31a26 26 0 0 1 0 38" fill="none"/>');
