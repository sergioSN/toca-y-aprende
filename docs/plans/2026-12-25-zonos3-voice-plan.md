# Plan pendiente: evaluar e integrar locuciones ZONOS3

[Diseño, situación y criterios](../specs/2026-12-25-zonos3-voice-design.md)

**Estado: sin ejecutar.** Este plan documenta la próxima implementación, no una versión publicada. Refrescar `main`, comprobar `.harness-lock.json`, AGENTS compartido/local y `ship-change` antes de comenzar; ejecutar el trabajo en la rama `feature/zonos3-voice` o equivalente, con base vigente. La documentación se ha preparado contra `732ea951fc82bd4d1afff9b8a56cf4fca14dbab8`.

1. **Inventario y línea base (VOZ-3/4).** Extraer los textos estáticos y claves de `scripts/voice.py`, `scripts/locale-prompts.json` y `scripts/locale-voice.py`. Contrastar `sw.js`, `i18n.mjs` y los llamadores de `app.mjs`/lecciones. Enumerar, decodificar y medir los 150 MP3 actuales; ejecutar pruebas de voz, lección y caché en la versión vigente. Registrar cualquier limitación previa para no atribuirla al cambio.
2. **Piloto aislado (VOZ-1/2/3).** En un entorno local autorizado o cloud apto, probar primero ZONOS3-Mini en CPU para español/inglés y conservar Matxa para valenciano; evaluar Small solo si hay recursos y acceso aprobados. Fijar revisiones/licencias y generar el lote corto fuera de `audio/`, usando textos existentes. Sin datos personales ni peso del modelo en el repo. Comparar escucha A/B, medidas y errores por idioma; si un idioma no pasa, retener su voz actual. Pedir decisión humana sobre las muestras y documentar resultado.
3. **Generador reproducible (VOZ-3).** Solo tras aceptar el piloto, implementar el adaptador de desarrollo en `scripts/` (sin duplicar catálogo de textos) para exportar MP3 con el formato y nombres actuales. Registrar manifiesto texto→audio de cada clave y licencia; añadir pruebas de inventario, decodificación y fallo seguro antes de reemplazar archivos. Probar una regeneración en un directorio temporal con la versión fijada; cualquier fichero fallido conserva la versión previa y bloquea la promoción del lote.
4. **Integración aislada (VOZ-4/5/6).** Reemplazar solo las locuciones aprobadas en `audio/` (es), `audio/va/` o `audio/en/`. Mantener `platform.mjs`, la lógica didáctica y las rutas salvo que una regresión concreta requiera corrección. Incrementar caché y versión coordinadamente y añadir pruebas de audio multilingüe offline/actualización; actualizar README, índice, documentación enlazada y licencias. No añadir descargas del modelo ni API al runtime.
5. **Gate, revisión y decisión (VOZ-1–7).** Usar el entorno local; si no está disponible, Codex Cloud. Ejecutar `pnpm install --frozen-lockfile`, `pnpm test`, comprobaciones de sintaxis y:
   - `node tests/browser.mjs URL`, `node tests/browser-voice.mjs URL`, `node tests/browser-languages.mjs URL`, `node tests/browser-lessons.mjs URL`, en servidor local con subruta.
   - El servidor de prueba `tests/upgrade_server.py` y `tests/browser-platform.mjs` para la migración desde la versión anterior; adaptar el fixture al cambio real, sin apuntar el servidor de pruebas a producción.
   - A/B de la voz completa aceptada, comprobación móvil/Safari y dispositivos disponibles; si falta el iPad físico dejar la prueba pendiente, sin afirmar que se ha validado.
   - Revisión independiente de solo lectura (duplicación, pronunciación, integridad, privacidad, coherencia documental), corregir y repetir pruebas tras cada edición. Registrar SHA revisado, comandos y resultados y pruebas humanas. No activar gasto de Actions ni publicar; el responsable decide la publicación después de la validación.
6. **Reversión (VOZ-7).** Conservar el commit anterior y sus audios; si se detecta regresión tras futura publicación, restaurar lote/idioma anterior con nueva versión de caché y la actualización habitual. Verificar reapertura offline sin perder avance o idioma; no limpiar almacenamiento ni pedir desinstalación.

## Entregables de una futura tarea

- Comparativa A/B y aprobación por idioma, con ejemplos, duración y calidad.
- Generador y manifiesto trazable, licencias, inventario completo y MP3 aceptados.
- Informes SDD bajo `.work/sdd/` con criterios VOZ-1–7, pruebas, revisión, riesgos y resultado. Separar todo bloqueo (entorno, dialecto, costes, prueba física) de lo verificado.
