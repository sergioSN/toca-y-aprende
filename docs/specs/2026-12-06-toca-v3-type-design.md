# Letra de palo · v3

Todo el texto visual de la app, incluidos avisos y zona de familias, se muestra
en mayúsculas conservando tildes. El idioma HTML sigue siendo español.
No se cambian las frases de voz, nombres accesibles, archivos de audio ni
diálogos propios del navegador. Las cinco vocales del juego se muestran como
trazos originales de rotulador: redondos, legibles, sin ornamentos que cambien
la letra y sin exigir trazar. Las opciones siguen siendo botones accesibles;
el dibujo no sustituye su nombre. No se añade una fuente ni dependencia externa.

Sergio decide publicar y valida las letras con un peque en un móvil real.
Pruebas: `tests/browser.mjs` cubre mayúsculas y vocales con Chromium a
320 y 390 px, ayuda de instalación, geometría, flujo y voz local de respaldo.
El test de tipografía debe fallar con v2 antes de la implementación.

Resultado: 10 pruebas unitarias, rondas offline en ambas anchuras y
actualización v2→v3 desde Inicio sin interrumpir una ronda.
