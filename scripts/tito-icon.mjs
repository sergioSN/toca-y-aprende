// @linked docs/specs/2026-12-06-toca-v9-icon-design.md
import {writeFileSync} from 'node:fs';
import {tito} from '../art.mjs';
const original=tito();
const body=original.slice(original.indexOf('>')+1,-'</svg>'.length);
const image='<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 256 256" role="img" aria-label="Tito, la tortuga">\n'+
 '<rect width="256" height="256" fill="#def1c9"/><circle cx="128" cy="128" r="95" fill="#fff5d9"/>\n'+
 '<g transform="translate(22.2 23) scale(2.3)" stroke="#302643" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">'+body+'</g>\n</svg>\n';
writeFileSync(new URL('../icons/tito.svg',import.meta.url),image);
