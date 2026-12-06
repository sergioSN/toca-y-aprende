# V13: cabecera compacta

Las tarjetas de idioma dominaban Inicio. Cada bandera comparte ahora con Compartir un marco visual cuadrado de 44 px y un área táctil de 72 px. No cambian los juegos, el progreso, los audios ni la URL compartida.

- **TB-1:** Los cuatro iconos se alinean en una fila a partir de 314 px, con las banderas juntas y Compartir a la derecha. Hay espacio para que no se solapen. En anchos menores los controles pueden ocupar dos filas sin perder área táctil.
- **TB-2:** Las banderas no llevan texto visible. Conservan sus nombres propios para tecnologías de asistencia y para el título del control. El idioma activo tiene borde y marca visibles, además de `aria-pressed`. El foco queda dibujado dentro de cada área.
- **TB-3:** Cambiar el idioma o actualizar la PWA conserva el progreso. Compartir funciona como antes.

Evidencia: `tests/browser-toolbar.mjs` (TB-1, TB-2: áreas, marcos, nombre accesible y selección), `tests/browser-languages.mjs`, `tests/browser-share.mjs` y `tests/browser-platform.mjs` (TB-3: idiomas sin conexión, compartir y actualización instalada desde v12).
