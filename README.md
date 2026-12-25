# Toca y aprende

Juego gratuito para descubrir formas, números y vocales en Infantil (3–5 años).
[Abrir la PWA](https://sergiosn.github.io/toca-y-aprende/).

## Empezar de cero

Elige una puerta: **Números**, **Formas** o **Vocales**. Cada una presenta
un solo símbolo: el lápiz lo dibuja automáticamente. Al terminar, puedes
repasar con el dedo, borrar o repetir la muestra con el ojo. Después, **Jugar**
abre el reto de reconocerlo, con una pista si hace falta. No se puntúa el gesto
ni hace falta dibujar para seguir.

- Números: del **1 al 9**, en orden. No necesitas saber contar.
- Formas: círculo, cuadrado y triángulo.
- Vocales: A, E, I, O y U.

Al salir se conserva solo el siguiente símbolo de las tres vías en el
navegador; no se guarda tinta ni respuestas. En **Para familias → Más juegos**
quedan los juegos libres de cinco rondas y de contar manzanas. No hay cuentas,
publicidad, analítica, micrófono, cámara ni peticiones de la app a terceras
partes. No es una evaluación de Infantil.

## Usar sin conexión e instalar

Tras la primera visita con internet, abre **Para familias** y espera a que diga
**Lista sin conexión**. Después podéis volver a jugar sin red. Pulsa **Instalar app** en Inicio. Si el
navegador no ofrece instalar, el mismo botón muestra los pasos para Chrome o
Safari. La app no muestra avisos de instalación automáticamente.
Cuando haya una nueva versión, verás **Actualizar app** en Inicio, nunca
durante una ronda; pulsa para activar y recargar.

En Inicio, **Compartir app** abre el menú del dispositivo. Si no está
disponible, copia el enlace o lo muestra para copiarlo manualmente. Solo
comparte la dirección de Inicio, nunca el progreso.

## Desarrollo

HTML/CSS/módulos nativos, sin dependencias de ejecución. Consulta
[AGENTS.md](AGENTS.md), el [diseño](docs/specs/2026-12-06-mvp-design.md),
el [plan](docs/plans/2026-12-06-mvp-plan.md) y la
[evidencia de v1](.work/sdd/2026-12-06-mvp/task-1-report.md). Para v2:
[estudio de mercado](docs/mercado-infantil.md), [diseño](docs/specs/2026-12-06-toca-v2-design.md)
y [evidencia](.work/sdd/2026-12-06-toca-v2/task-1-report.md).
Las pruebas usan el ejecutor de Node y no requieren paquetes adicionales. Desde la raíz, con Node 22 y Corepack, puedes ejecutar lo siguiente.

```sh
corepack enable pnpm
pnpm install --frozen-lockfile
pnpm test
```

Para la prueba end-to-end instala Playwright en un
directorio de pruebas, arranca un servidor estático con la app en una subruta
y ejecuta `node tests/browser.mjs URL`. Se puede indicar el módulo mediante
`PLAYWRIGHT_MODULE` y el binario mediante `CHROMIUM`.
Con el historial de v13 disponible, arranca `python3 tests/upgrade_server.py`
y ejecuta `node tests/browser-platform.mjs` para comprobar el aviso y el cambio
de v13 a la versión candidata en la misma URL. Para el modo guiado ejecuta también `node tests/browser-lessons.mjs URL`. No ejecutar el servidor de prueba
en producción.
Pages publica desde `main`, raíz, sin compilación. No hay variables privadas.

Las ilustraciones SVG son propias. En v5 las 48 consignas se generan localmente
con [Piper](https://github.com/OHF-Voice/piper1-gpl), modelo español de España
[davefx medium](https://huggingface.co/rhasspy/piper-voices/blob/v1.0.0/es/es_ES/davefx/medium/MODEL_CARD)
(dataset CC0 según su ficha). Se publican solo los MP3, no el modelo ni el
motor. [Script](scripts/voice.py): Python con `piper-tts==1.3.0`, FFmpeg y el
modelo `es_ES-davefx-medium.onnx` y su JSON de la misma versión verificados
por SHA-256. En la app no se llama a un sintetizador del sistema ni a un servicio remoto.

La v3 muestra todo el texto de la app en mayúsculas con tildes.
Las vocales llevan [un trazo de rotulador](docs/specs/2026-12-06-toca-v3-type-design.md);
no hay que dibujar ni seguir un trazo para jugar.

La v4 cambia la entrada a [lecciones guiadas desde cero](docs/specs/2026-12-06-first-steps-design.md).
Consulta el [plan](docs/plans/2026-12-06-first-steps-plan.md) y
[la evidencia](.work/sdd/2026-12-06-toca-v4-first/task-1-report.md).

La [v5](docs/specs/2026-12-06-toca-v5-voice-design.md) cambia la locución y
muestra cifras y letras directamente en Inicio. En v7 el botón **Volver a empezar** se ve directamente en Inicio. Una
confirmación protege el progreso de las tres lecciones de ese navegador.

La [v6](docs/specs/2026-12-06-toca-v6-friendly-design.md) incorpora el jardín
de Tito, tipografía infantil y el ejemplo de lápiz. El punto amarillo señala
dónde empezar; la flecha marca la primera dirección, sin evaluar el dibujo.
Desde v7 la demostración empieza sola y el ojo permite repetirla. Con movimiento reducido se
muestra el recorrido completo sin mover el lápiz.
Consulta los [referentes de trazo](docs/trazo-referentes.md).

Fredoka de [Google Fonts, revisión fijada](https://github.com/google/fonts/tree/4662aa00aa3cbe69de11428b65ead922c2ab9683/ofl/fredoka),
empaquetada en `fonts/fredoka-es.woff2` (Latin; pesos 500–700, ancho 100).
Se conservan tildes, ñ, ü, ¿ e ¡. Licencia [OFL 1.1](fonts/Fredoka-OFL.txt).
Las letras que se trazan no dependen de la fuente: son dibujos propios.

[V7: primero mirar y trazar](docs/specs/2026-12-06-toca-v7-trace-first-design.md) · [Pruebas](.work/sdd/2026-12-06-toca-v7/task-1-report.md).

La v9 usa a Tito como [icono de instalación](docs/specs/2026-12-06-toca-v9-icon-design.md).

La [v10](docs/specs/2026-12-06-toca-languages-design.md) deja elegir
castellano, valencià o English en Inicio, con voz en cada idioma y sin red.
El progreso no se pierde al cambiar. Toca a Tito para oír su presentación.
Cuando se completa un juego, la pantalla final ofrece volver a Inicio
o repetir ese juego explícitamente.

En v11, el selector de idioma son tres botones con bandera y nombre visibles en Inicio.

En v12, las banderas están arriba del todo y Compartir es el icono de la esquina superior derecha.

En [v13](docs/specs/2026-12-06-toca-v13-compact-toolbar-design.md), las banderas y Compartir tienen el mismo tamaño visual y son igual de fáciles de tocar. El lector de pantalla sigue anunciando cada idioma por su nombre.

En [v14](docs/specs/2026-12-06-toca-v14-trace-pace-design.md), el lápiz marca dónde empieza, se mueve más despacio, levanta la punta entre trazos y deja ver el dibujo terminado antes de dar turno al niño.

### Pendiente: mejora de voz offline

La evaluación de ZONOS3 todavía no ha sustituido las locuciones actuales. Consulta el [diseño](docs/specs/2026-12-25-zonos3-voice-design.md) y el [plan](docs/plans/2026-12-25-zonos3-voice-plan.md) antes de regenerarlas: se conserva la PWA sin conexión y cada idioma se valida por separado.
