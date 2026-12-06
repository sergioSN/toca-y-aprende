// @linked docs/specs/2026-12-06-toca-languages-design.md · ID-1–ID-4.
export const languages={es:'es',va:'ca-valencia',en:'en-GB'};
const strings={
 finished:['¡Bien hecho!','Molt bé!','Well done!'],
 finishShapes:['¡Formas terminadas!','Formes completades!','Shapes finished!'],
 finishNumbers:['¡Números terminados!','Nombres completats!','Numbers finished!'],
 finishVowels:['¡Vocales terminadas!','Vocals completades!','Vowels finished!'],
 finishHome:['Inicio','Inici','Home'],
 replayTrack:['Repetir este juego','Repeteix este joc','Play this game again'],
 language:['Idioma','Llengua','Language'],
 greeting:['Habla con Tito','Parla amb Tito','Talk to Tito'],
 hello:['¡Hola, soy Tito! Elige una puerta.','Hola, soc Tito! Tria una porta.','Hello, I’m Tito! Pick a door.'],
 tagline:['Empieza de cero con Tito.','Comença de zero amb Tito.','Start from scratch with Tito.'],
 shapes:['Formas','Formes','Shapes'],numbers:['Números','Nombres','Numbers'],vowels:['Vocales','Vocals','Vowels'],
 circle:['círculo','cercle','circle'],square:['cuadrado','quadrat','square'],triangle:['triángulo','triangle','triangle'],star:['estrella','estrela','star'],
 countDoor:['Contar manzanas','Comptar pomes','Count apples'],
 home:['Volver a Inicio','Torna a Inici','Back to Home'],repeat:['Repetir consigna','Repeteix la consigna','Repeat the instruction'],
 lessonNav:['Controles de la lección','Controls de la lliçó','Lesson controls'],
 gameNav:['Controles del juego','Controls del joc','Game controls'],
 options:['Opciones','Opcions','Choices'],
 challenge:['Reto {n} de 5','Repte {n} de 5','Round {n} of 5'],
 again:['Jugar otra ronda','Juga una altra ronda','Play another round'],
 againAsk:['¿Jugamos otra vez?','Juguem una altra vegada?','Shall we play again?'],
 nextChallenge:['Siguiente reto','Repte següent','Next round'],
 view:['Ver cómo se hace','Mira com es fa','Show me how'],clear:['Borrar trazo','Esborra el traç','Erase drawing'],
 guide:['Guía para repasar {n}','Guia per a repassar {n}','Guide for tracing {n}'],
 look:['Mira','Mira','Watch'],find:['Busca','Busca','Find'],turn:['Tu turno','Ara tu','Your turn'],
 done:['¡Lo hiciste!','Ho has fet!','You did it!'],good:['¡Muy bien!','Molt bé!','Well done!'],
 retry:['Prueba otra vez','Torna-ho a provar','Try again'],
 retryHint:['Mira el ejemplo. Prueba otra vez.','Mira l’exemple. Torna-ho a provar.','Look at the example. Try again.'],
 end:['Has llegado al final. Puedes volver a empezar.','Has arribat al final. Pots tornar a començar.','You’ve reached the end. You can start again.'],
 practised:['Ya has practicado {n}.','Ja has practicat {n}.','You’ve practised {n}.'],
 play:['Jugar','Juga','Play'],next:['Siguiente','Següent','Next'],
 show:['Este es el {n}','Este és el {n}','This is the {n}'],showVowel:['Esta es la {n}','Esta és la {n}','This is the letter {n}'],
 pick:['Toca el {n}','Toca el {n}','Tap the {n}'],pickVowel:['Toca la {n}','Toca la {n}','Tap the letter {n}'],
 trace:['Repasa el {n}','Repassa el {n}','Trace the {n}'],traceVowel:['Repasa la {n}','Repassa la {n}','Trace the letter {n}'],
 count:['Busca {n}','Busca {n}','Find {n}'],apples1:['1 manzana','1 poma','1 apple'],apples:['{n} manzanas','{n} pomes','{n} apples'],
 install:['Instalar app','Instal·la l’app','Install app'],update:['Actualizar app','Actualitza l’app','Update app'],
 installGuide:['Cómo instalar la app','Com instal·lar l’app','How to install the app'],
 installAsk:['¿No aparece el instalador?','No apareix l’instal·lador?','No install button?'],
 android:['Android: abre esta página en Chrome, no en la vista previa de otra app. Toca ⋮ → Instalar o Añadir a pantalla de inicio.','Android: obri esta pàgina en Chrome, no en la vista prèvia d’una altra app. Toca ⋮ → Instal·la o Afig a la pantalla d’inici.','Android: open this page in Chrome, not in another app’s preview. Tap ⋮ → Install or Add to Home Screen.'],
 appleHelp:['iPhone o iPad: abre la página en Safari → Compartir → Añadir a pantalla de inicio.','iPhone o iPad: obri la pàgina en Safari → Compartix → Afig a la pantalla d’inici.','iPhone or iPad: open the page in Safari → Share → Add to Home Screen.'],
 share:['Compartir app','Compartix l’app','Share app'],link:['Enlace de la app','Enllaç de l’app','App link'],
 copied:['Enlace copiado.','Enllaç copiat.','Link copied.'],copy:['Selecciona y copia este enlace.','Selecciona i copia este enllaç.','Select and copy this link.'],
 reset:['Volver a empezar','Torna a començar','Start again'],cancel:['Cancelar','Cancel·la','Cancel'],
 resetAsk:['Se reiniciarán los tres juegos en este navegador: 1, círculo y A.','Es reiniciaran els tres jocs en este navegador: 1, cercle i A.','This resets all three games in this browser: 1, circle and A.'],
 resetConfirm:['Sí, reiniciar progreso','Sí, reinicia el progrés','Yes, reset progress'],
 resetDone:['Progreso reiniciado: 1, círculo y A.','Progrés reiniciat: 1, cercle i A.','Progress reset: 1, circle and A.'],
 resetError:['No he podido reiniciar el progreso de este navegador.','No s’ha pogut reiniciar el progrés d’este navegador.','Could not reset progress in this browser.'],
 family:['Para familias','Per a famílies','For families'],
 familyGuide:['Elegid un juego y tocad el altavoz para repetir. Cuando la app indique «Lista sin conexión», podéis jugar sin internet. Para instalarla, usad «Añadir a pantalla de inicio» o «Instalar» en el menú del navegador.','Trieu un joc i toqueu l’altaveu per a repetir. Quan l’app diga «Ja pots jugar sense connexió», podeu jugar sense internet. Per a instal·lar-la, trieu «Afig a la pantalla d’inici» o «Instal·la».','Choose a game and tap the speaker to hear it again. When you see “Ready to play offline”, you can play without internet. Use “Add to Home Screen” or “Install” to install the app.'],
 privacy:['Solo se guardan en este navegador el símbolo y el idioma. Sin cuentas, anuncios, seguimiento, micrófono ni cámara. Es un juego corto para compartir, no una evaluación.','En este navegador només es guarda el símbol on t’has quedat i la llengua. Sense comptes, anuncis, seguiment, micròfon ni càmera. És un joc, no una avaluació.','This browser remembers where you stopped and the language you chose. No accounts, ads, tracking, microphone or camera. It’s a game, not a test.'],
 offline:['Lista sin conexión.','Ja pots jugar sense connexió.','Ready to play offline.'],
 offlineFail:['El navegador no ha guardado la app sin conexión.','El navegador no ha guardat l’app per a jugar sense connexió.','This browser did not save the app for offline play.'],
 version:['Versión 14','Versió 14','Version 14'],
 more:['Más juegos','Més jocs','More games'],
 moreHint:['Práctica libre y contar manzanas. No hace falta para empezar las lecciones.','Joc lliure i comptar pomes. No cal per a començar les lliçons.','Free play and apple counting. You don’t need these to start the lessons.'],
 audioFail:['No se ha podido reproducir. Toca el altavoz otra vez.','No s’ha pogut reproduir. Toca l’altaveu una altra vegada.','Could not play audio. Tap the speaker again.'],
};
const ids={es:0,va:1,en:2};
const key='toca-y-aprende:language';
let lang='es';
export const currentLanguage=()=>lang;
export function getLanguage(storage){
 try{const saved=storage.getItem(key);return Object.hasOwn(ids,saved)?saved:'es';}
 catch{return 'es';}
}
export function setLanguage(next,storage){
 if(!Object.hasOwn(ids,next))return false;
 lang=next;
 try{storage.setItem(key,lang);}catch{/* change still applies to this page */}
 return true;
}
export function t(key,n){
 const value=strings[key][ids[lang]];
 return n===undefined?value:value.replace('{n}',()=>String(n));
}
export function clipURL(key){
 return './audio/'+(lang==='es'?'':lang+'/')+key+'.mp3';
}
export function translatePage(doc){
 doc.documentElement.lang=languages[lang];
 for(const el of doc.querySelectorAll('[data-text]'))el.textContent=t(el.dataset.text);
 for(const el of doc.querySelectorAll('[data-label]'))el.setAttribute('aria-label',t(el.dataset.label));
 for(const el of doc.querySelectorAll('[data-tooltip]'))el.title=t(el.dataset.tooltip);
}
