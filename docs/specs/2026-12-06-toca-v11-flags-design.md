# V11: idiomas de un vistazo
Sergio pidió sustituir el desplegable por banderas. En Inicio se ven tres
botones: Castellano, Valencià, English. Las enseñas son dibujos vectoriales
simplificados propios, pistas visuales para los tres paquetes de voz,
no equivalencias exclusivas entre país e idioma. Referencias:
[España](https://www.lamoncloa.gob.es/espana/leyfundamental/paginas/titulo_preliminar.aspx),
[Comunitat Valenciana](https://www.boe.es/buscar/act.php?id=BOE-A-1982-17235#a4),
[Reino Unido](https://www.royal.uk/union-jack).

- B1: los tres botones visibles en Inicio a 320 px, ≥72 px de ancho y alto.
- B2: el idioma actual indica selección con un visto y aria-pressed, no
  solo color; nombres accesibles y nativos, también al pulsar con teclado.
- B3: alternar sin red cambia textos y voz, mantiene el foco y no altera
  el número o símbolo guardado. Conserva el idioma previo al actualizar.

Prueba: `tests/browser-languages.mjs`, `tests/browser-platform.mjs`.
Publicación por decisión de Sergio. No cambian voces, recorridos ni icono.
