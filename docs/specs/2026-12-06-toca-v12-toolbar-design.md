# V12: idiomas y compartir en la cabecera
Sergio pidió los idiomas arriba y compartir como en Pizarra y Entrena.
En Inicio las tres banderas van antes de la portada y los juegos, con sus
nombres nativos y selección visible. Compartir usa el icono de tres puntos
conectados en la esquina derecha. Conserva su nombre para lectores de
pantalla y la superficie de 72 px, aunque el dibujo es compacto.

- H1: banderas e icono en la misma cabecera a 320/390 px sin cortar la app.
- H2: compartir sigue enviando solo la URL limpia. Sin menú nativo, copia
  o muestra el enlace al lado del control; cancelar no copia.
- H3: reinicio sigue visible con confirmación; idioma, voz y avance intactos.

Pruebas: `tests/browser-share.mjs`, `tests/browser-languages.mjs` y
`tests/browser-voice.mjs`. Publicación por decisión de Sergio.
