# Mejorar la voz offline con ZONOS3

**Estado: propuesta pendiente de implementación y validación. 25/12/2026.**

Base revisada: `main` en `732ea951fc82bd4d1afff9b8a56cf4fca14dbab8`. La v14 mantiene tres idiomas y una única secuencia didáctica. Este documento no introduce cambios en la app, sus audios ni la publicación.

[Plan de trabajo](../plans/2026-12-25-zonos3-voice-plan.md) · [Diseño de voz v5](2026-12-06-toca-v5-voice-design.md) · [Idiomas v10](2026-12-06-toca-languages-design.md)

## Objetivo y límites

Evaluar una voz más natural, cálida y clara para Tito y las consignas de Infantil (3–5 años), sin sacrificar la comprensión de las letras, los números, las figuras, el ritmo del trazo ni el funcionamiento sin conexión. Mantener el vocabulario de cada idioma, el progreso, la navegación y la privacidad existentes.

No se necesita un servicio TTS en producción. La generación será una operación de desarrollo sobre textos estáticos y el navegador seguirá reproduciendo únicamente MP3 locales bajo la subruta de la PWA. No añadir Web Speech, micrófono, grabaciones de menores, datos personales, analítica, credenciales en el repositorio ni dependencias de ejecución. No abrir una contratación de GPU o API ni consumir cuota de pago sin aprobación específica.

## Inventario actual

- Castellano (`es`): Piper Davefx (es-ES), textos y hashes en [scripts/voice.py](../../scripts/voice.py), salida `audio/<clave>.mp3`. Incluye las cinco vocales con ejemplos (A de avión, etc.), los números contados y el vocabulario de las formas.
- Valenciano (`va`): BSC Matxa-TTS v2, voz Gina (6).
- Inglés (`en`): Piper Alba (en-GB).
- Los dos últimos se generan con [scripts/locale-voice.py](../../scripts/locale-voice.py) a partir de [scripts/locale-prompts.json](../../scripts/locale-prompts.json), con salida `audio/va/` y `audio/en/`. Los scripts fijan modelos mediante SHA-256, codifican mono MP3 a 24 kHz y 48 kb/s con 65 ms iniciales y 150 ms de silencio final añadidos.
- `sw.js` declara 50 claves por idioma (150 rutas en total), incluidas salutación y meta; `i18n.mjs` resuelve la ruta relativa. `app.mjs` delega en `createClipVoice` de `platform.mjs`: repetición, interrupciones y avisos conservan su comportamiento actual, así como el avance guiado de `lesson.mjs` / `lesson-ui.mjs`.

## Candidatos y evidencia previa

- [mlx-community/ZONOS3-Small-nvfp4](https://huggingface.co/mlx-community/ZONOS3-Small-nvfp4), variante concreta propuesta: MLX para Apple Silicon, descarga de unos 40,4 GB, pico comunicado de 41–44 GB de RAM en Mac M4 Pro de 64 GB. No cabe en el entorno cloud Linux actual. No empotrarla en la PWA.
- [Zyphra/ZONOS3-Small](https://huggingface.co/Zyphra/ZONOS3-Small), modelo base con español, inglés y catalán entre sus lenguas primarias. La [demo oficial](https://huggingface.co/spaces/Zyphra/ZONOS3-Small) devolvió dos muestras cortas de prueba el 25/12/2026 (Rodrigo, Ximena); no se consiguieron exportar ni escuchar, por lo que no prueban una mejora de calidad ni validan el valenciano.
- [Zyphra/ZONOS3-Mini](https://huggingface.co/Zyphra/ZONOS3-Mini) y [alternativa GGUF de CPU](https://huggingface.co/ggml-org/ZONOS3-Mini-GGUF): primera vía a investigar sin GPU contratada. El peso principal Q8 publicado ronda 855 MB, sin contar codec y otros archivos. La ficha incluye español e inglés, pero no lista catalán. La descarga no se completó en el entorno de evaluación. No se afirma que la variante se haya ejecutado ni que sea mejor que Piper.
- Modelo Small base y conversiones MLX/GGUF referidas usan licencia Apache 2.0 según su ficha. Verificar de nuevo licencias de las revisiones fijadas, voz o muestra de referencia y codec, reglas de redistribución, atribuciones y procedencia antes de publicar cualquier audio. No clonar voces de menores ni de terceros sin derechos demostrados. Mantener créditos de Piper Davefx, Alba y Matxa mientras se usen sus clips.

## Diseño propuesto

Un proceso de generación reutilizable, fuera del navegador: inventariar claves y texto exactos, crear un lote candidato aislado, comparar cada voz con la vigente y conservar los MP3 originales por idioma hasta superar sus criterios. Mantener nombres, rutas y formato de salida. No convertir otros dialectos en valenciano por mera detección de idioma; una distinción como «huit», «este», «u» y las vocales requiere escucha de una persona competente en valenciano. Si la cobertura, autorización o calidad es insuficiente, seguir usando Matxa Gina para valenciano y Piper para el resto de idiomas no aprobados.

Registrar un manifiesto de generación reproducible por clip: `locale`, `key`, ruta de texto fuente, texto exacto y SHA-256, identificador y revisión del motor/modelo/codec, voz autorizada y licencia, configuración (semilla cuando proceda, ritmo, normalización, formato), comando, SHA-256 del MP3, duración, bytes y fecha. No duplicar fuentes de frases ni publicar pesos del modelo. El manifiesto y la evidencia deben describir exactamente los audios que se incluyan.

## Criterios de aceptación para una futura implementación

| ID | Criterio y evidencia |
| --- | --- |
| VOZ-1 | Lote pequeño por idioma candidato, con presentación de Tito, vocales aisladas y en consigna, números (1 y 8), círculo/cuadrado/triángulo, manzanas, «muy bien», repetir y guía de trazo. Escucha A/B con voz vigente; registrar para cada fichero texto correcto, ausencia de cortes/ruidos, articulación comprensible y timbre estable, cálido y no apresurado; rechazar cualquier error. ASR solo como apoyo, nunca como sustituto de la escucha de vocales. |
| VOZ-2 | Validación lingüística humana de es-ES y en-GB, pronunciación inequívoca de A/E/I/O/U y sus nombres ingleses. Para `va`, revisión humana competente del vocabulario, vocales, acento local y consignas; conservar Matxa si no supera a la voz existente. No prometer equivalencia de fonética ni de acento sin prueba. |
| VOZ-3 | Inventario de todas las claves del `sw.js` y de los tres idiomas sin omisiones, extras accidentales, silencio defectuoso ni MP3 corruptos. Verificar con decodificación completa, medir pico (sin clipping), duración, silencio inicial/final y tamaño de cada clip y totales antes/después; documentar y revisar aumentos. Mantener mono 24 kHz, 48 kb/s o justificar otro formato compatible y probado. Manifiesto y licencias verificables. |
| VOZ-4 | `pnpm test`, comprobación de sintaxis y Chromium local bajo subruta, `node tests/browser.mjs URL`, `node tests/browser-voice.mjs URL`, `node tests/browser-languages.mjs URL` y `node tests/browser-lessons.mjs URL`. Comprobar reproducción completa, repetición sin duplicar, cambio de pantalla/idioma sin solapamiento, recuperación de fallo, transición de demo de trazo a turno del niño y navegación sin pérdida de progreso. Añadir recorridos de audio multilingüe y descarga offline; sin acceso a voz del sistema ni peticiones externas. |
| VOZ-5 | Con una caché anterior, actualizar solo al pulsar «Actualizar app» desde Inicio. Subir versión visible (`i18n.mjs`, `package.json` y referencias reales) y nombre de caché (`sw.js`) únicamente cuando cambien recursos públicos; mantener claves de progreso y ajustes. Tras instalar y ver «Lista sin conexión», recargar sin conexión y oír las tres voces. Verificar respondiendo a una pausa/corte mediante repetir. |
| VOZ-6 | Prueba manual móvil y Safari/iPad disponibles: audio completo y altavoz accesible, cambio de idioma, trazo, final y vuelta a Inicio (incluida ejecución offline cuando el navegador soporte PWA). El iPad mini físico iOS 9 requiere validación propia de compatibilidad; no deducirla de Chromium ni prometer soporte nuevo. Registrar dispositivo/versión y límites. No publicar la mejora si regresa el funcionamiento existente. |
| VOZ-7 | Aprobación humana del lote y autorización de publicación con evidencia. Guardar revisión/artefactos anteriores, permitir restaurarlos por idioma con el mecanismo normal de actualización y una versión de caché nueva, sin borrar datos, reinstalar ni degradar al usuario. |

## Decisiones pendientes

Seleccionar motor y voces por idioma tras la comparación; dimensionar almacenamiento y tiempo de generación; elegir un entorno compatible con descarga permitida y sin coste adicional, o pedir autorización específica si se requiere GPU/API de pago. Si no puede verificarse el entorno, no cambiar los audios. Registrar medidas, resultados y decisiones en el informe de tarea. Se aprueba cada idioma por separado; la publicación es una decisión posterior del responsable del repositorio.
