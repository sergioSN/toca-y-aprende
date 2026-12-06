# V8: compartir desde Inicio
Sergio pidió compartir Toca y aprende como Pizarra y Entrena, sin abrir el
menú para familias. No cambia ninguna lección, locución ni clave de progreso.

- SH-1: botón con icono y texto en Inicio en un móvil de 320 px.
- SH-2: menú nativo; ante falta de soporte o error, copia o enlace
  seleccionable. Cancelar el menú no copia nada.
- SH-3: solo la URL limpia de Inicio, conserva la subruta y descarta
  consultas y fragmentos. Funciona sin internet si la app ya está en caché.

Evidencia: `tests/browser-share.mjs`, tres casos en 320/390 px.
Decisión de publicación: Sergio.
