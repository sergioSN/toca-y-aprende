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
// @linked docs/specs/2026-12-06-toca-v2-design.md · Tito and his original scenes.
const ink='#302643';
export function tito(celebrate=false){
  return frame(
    '<ellipse cx="46" cy="68" rx="33" ry="3" fill="#edddbd" stroke="none"/>'+
    '<path d="M66 54l15-3-7 12M31 58l-5 11h12l5-8m12-2-2 10h11l6-11" fill="#92d7b4"/>'+
    '<path d="M27 58c0-22 11-35 28-35 16 0 25 14 25 35Z" fill="#78ae77"/>'+
    '<path d="M38 57c1-14 8-24 18-31 6 6 10 18 10 31M27 54q27-7 50 0" fill="none" stroke="#477857"/>'+
    '<path d="M40 27c-7-8-21-9-27 4C3 52 16 63 29 59c13-3 17-22 11-32Z" fill="#a8e0b0"/>'+
    '<circle cx="23" cy="37" r="2.4" fill="'+ink+'" stroke="none"/>'+
    '<path d="M15 46q5 5 10 2" fill="none"/>'+
    '<circle cx="18" cy="43" r="2.5" fill="#ffb6a7" stroke="none"/>'+
    (celebrate?'<path d="m75 5 3 8 8 1-6 5 2 9-7-5-7 5 2-9-6-5 8-1Z" fill="#ffd968"/>':''),
    '0 0 93 76');
}
function littleScene(body,ground){
  return frame('<path d="M4 35Q12 10 54 11t42 33v24H4Z" fill="#fffbed" stroke="none"/>'+
    '<path d="M4 61q22-10 48-5 23 5 44-1v11H4Z" fill="'+ground+'" stroke="none"/>'+body,'0 0 100 72');
}
export const scenes={
  shapes:littleScene('<path d="m17 53 24-37 23 37Z" fill="#ff9d79"/><rect x="28" y="46" width="28" height="23" rx="3" fill="#cfa8e7"/><circle cx="68" cy="48" r="17" fill="#83d8c0"/><path d="M81 22v8m-4-4h8" stroke="#b16732"/>','#eed68a'),
  numbers:littleScene('<path d="M52 39q6 13-1 24h15q-5-7-3-24" fill="#ba803f"/><path d="M24 28q-2-14 13-17 11-10 23 0 16-5 22 11 10 15-5 21H33q-15-1-9-15Z" fill="#a1d4a0"/><g fill="#ee7959" stroke-width="2.4"><circle cx="41" cy="24" r="5"/><circle cx="64" cy="30" r="5"/><circle cx="24" cy="61" r="6"/></g><path d="M16 62h20l-4 7H20Z" fill="#ffd08a"/>','#b9d1a0'),
  vowels:littleScene('<path d="M15 59q-8-17 0-22 8 5 3 22m67 1q-3-13 6-16 5 9-3 17" fill="#91c879" stroke-width="2"/><path d="M23 18q16-5 27 3 12-8 28-3v40q-15-3-28 4-14-7-27-4Z" fill="#fff6da"/><path d="M50 24v35" fill="none" stroke-width="2"/><path d="m29 46 7-14 8 14m-12-5h10" stroke="#633589" stroke-width="3"/><path d="M64 34c-7-1-10 15-3 16 7 2 13-14 7-16Z" fill="none" stroke="#633589" stroke-width="3"/>','#dbb8e3'),
};

// @linked docs/specs/2026-12-06-toca-v3-type-design.md · original marker glyphs.
export const vowelStrokes = Object.freeze({
  A:'M13 68Q22 39 40 14Q55 39 67 68M24 49Q41 47 56 50',
  E:'M62 15Q42 13 22 17L22 66Q41 69 62 66M23 41Q40 39 54 41',
  I:'M25 15Q42 13 56 15M40 16Q38 42 41 66M25 66Q42 68 56 66',
  O:'M40 13C21 13 13 26 13 41S23 68 40 68S67 55 67 40S58 13 40 13Z',
  U:'M15 16Q15 31 16 45C17 61 24 68 40 68C56 68 64 58 65 45Q66 29 65 16',
});
export function vowelGlyph(letter){
  const stroke=vowelStrokes[letter];
  return stroke?'<svg class="vowel-mark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" aria-hidden="true" focusable="false"><path d="'+stroke+'" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>':'';
}
// @linked docs/specs/2026-12-06-toca-v5-voice-design.md · VO-3.
const letters=(paths,width='4.4')=>frame('<g fill="none" stroke="#43285d" stroke-width="'+width+'">'+paths.map(d=>'<path d="'+d+'"/>').join('')+'</g>','0 0 100 72');
export const directSigns={
  numbers:letters([
    'M10 31l9-10v35',
    'M35 30c2-13 25-13 25 0 0 9-17 16-25 26h25',
    'M72 23c6-4 19-4 21 5 1 7-5 9-11 10 5 0 12 3 12 9 0 12-15 13-22 8',
  ],'5.8'),
  vowels:letters([
    'M7 30 18 7l11 23M11 23h14',
    'M62 7H43v23h19M43 18h14',
    'M74 7h18M83 7v23M74 30h18',
    'M29 40c-8 0-13 5-13 12s5 12 13 12 13-5 13-12-5-12-13-12Z',
    'M59 40v13c0 7 4 11 11 11s11-4 11-11V40',
  ]),
};
// @linked docs/specs/2026-12-06-toca-v6-friendly-design.md · original garden.
export const titoGarden=frame(
  '<path d="M17 69q4-11 13-9 5-7 12-5 16-9 32 0 17-3 29 11l1 7H16Z" fill="#b9e398" stroke="none"/>'+
  '<path d="M11 70q7-11 23-10m54 8q9-10 18-7" fill="none" stroke="#77a862" stroke-width="2"/>'+
  '<g fill="#ffc357" stroke="#a95b25" stroke-width="1.5"><path d="M15 18v12M9 24h12"/><path d="M103 10v12m-6-6h12"/><circle cx="21" cy="50" r="2"/><circle cx="109" cy="40" r="2"/></g>'+
  '<g transform="translate(24 9) scale(.77)">'+tito().replace('viewBox=','width="93" height="76" viewBox=')+'</g>',
  '0 0 120 79');
