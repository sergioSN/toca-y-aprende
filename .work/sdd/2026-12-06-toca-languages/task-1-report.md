# Evidencia de v10
- ID-1: selector Castellano, Valencià, English. UI y accesibilidad traducidas.
- ID-2: 50 consignas por idioma; se añaden 102 archivos (1.3 MiB asignados
  para los dos idiomas nuevos), sin voz del sistema ni peticiones externas.
  El origen y las licencias se documentan en el diseño. Falta que Sergio
  (o un hablante) valore las muestras y el uso con un peque en dispositivo real.
- ID-3: el selector conserva idioma al recargar y deja intacto el progreso.
  Validado el salto v9→v10 con una lección en marcha, elección de actualizar
  y recuperación sin red. Sin cambios en el enlace compartido.
- ID-4: Tito es opcional; se oyen saludos de los tres idiomas sin internet.
  Respeta movimiento reducido y permite entrar a las lecciones sin saludar.
- ID-5: las tres rutas terminan y la acción principal vuelve a Inicio.
  Reabrir muestra la meta; repetir debe pulsarse a propósito.

14 pruebas unitarias, sintaxis, Chromium isMobile 320/390 px: 17 lecciones
y 3 juegos libres en cada tamaño, voz, cache, compartir, confirmar el
reinicio y actualización. No se publica sin el visto bueno de Sergio.
