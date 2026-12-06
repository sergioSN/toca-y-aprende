# V9: Tito en la pantalla de inicio
La tortuga de la portada sustituye las formas como icono de instalación,
Safari y pestaña. Se conservan el ID, la URL y el progreso de la PWA.
Rutas nuevas para que los navegadores no reutilicen los dibujos anteriores.
Los ficheros viejos no se borran, por compatibilidad con accesos ya creados.

- IC-1: manifiesto con PNG 192 y 512, este último con margen maskable
  (el trazo oscuro queda dentro del círculo seguro).
- IC-2: Apple Touch 180 px y favicon SVG con el mismo dibujo. Los cuatro
  formatos se cargan offline.
- IC-3: E2E Chromium comprueba archivos y medidas en subruta. La renovación
  de icono de un acceso ya instalado depende del sistema. Un acceso
  nuevo sí solicita los ficheros nuevos. No recomendar borrar datos.

Reproducir: `node scripts/tito-icon.mjs`, luego renderizar el SVG a
192/512/180 px con CairoSVG. Responsable de publicación: Sergio.
