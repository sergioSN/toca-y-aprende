# Toca y aprende

Juego gratuito para descubrir formas, números y vocales en Infantil (3–5 años).
[Abrir la PWA](https://sergiosn.github.io/toca-y-aprende/).

- **Formas:** círculo, cuadrado y triángulo. Toca la figura que ves y oyes.
- **Números:** une número y cantidad contando manzanas. Del 1 al 5 al principio;
  pueden salir del 6 al 10 tras tres aciertos a la primera en la ronda.
- **Vocales:** A de avión, E de elefante, I de isla, O de oso y U de uvas.

Hay cinco retos por ronda y siempre puedes repetir la consigna. No hay reloj,
penalizaciones ni progresos guardados. Sin cuentas, publicidad, analítica,
micrófono, cámara ni peticiones de la app a terceras partes. El sitio se aloja en
GitHub Pages. No mide ni evalúa la preparación para Primaria.

## Usar sin conexión e instalar

Tras la primera visita con internet, abre **Para familias** y espera a que diga
**Lista sin conexión**. Después podéis volver a jugar sin red. En el menú del
navegador usa **Instalar** o **Añadir a pantalla de inicio**. Si aparece el botón
**Actualizar app** en Inicio, púlsalo para usar la última versión.

## Desarrollo

HTML/CSS/módulos nativos, sin dependencias de ejecución. Consulta
[AGENTS.md](AGENTS.md), el [diseño](docs/specs/2026-12-06-mvp-design.md),
el [plan](docs/plans/2026-12-06-mvp-plan.md) y la
[evidencia de validación](.work/sdd/2026-12-06-mvp/task-1-report.md).
Ejecuta `npm test`. Para la prueba end-to-end instala Playwright en un
directorio de pruebas, arranca un servidor estático con la app en una subruta
y ejecuta `node tests/browser.mjs URL`. Se puede indicar el módulo mediante
`PLAYWRIGHT_MODULE` y el binario mediante `CHROMIUM`.
Pages publica desde `main`, raíz, sin compilación. No hay variables privadas.

Las ilustraciones SVG son propias del proyecto. Las consignas son frases
originales, renderizadas localmente con voz sintética española de
[eSpeak NG](https://github.com/espeak-ng/espeak-ng) (solo se distribuye
el audio, no el motor); [script reproducible](scripts/voice.py)
(`espeakng-loader==0.2.4`, `ffmpeg`). La voz no depende del sistema del móvil.
