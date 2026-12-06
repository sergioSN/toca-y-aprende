# V14: un ritmo más fácil de seguir para el trazo

Cada lección sigue enseñando automáticamente primero y ofrece el dedo después. El lápiz ya no dedica el mismo segundo a una línea corta y a un contorno largo.

- **TP-1 · Ritmo:** el lápiz muestra el punto de arranque durante 300 ms. Cada trazo tarda entre 1,6 y 3 s, según su longitud. El 1 pasa de unos 1,15 a unos 2,35 s en total, incluidas las pausas.
- **TP-2 · Separación:** el lápiz se levanta 450 ms al cambiar de trazo, sin aparentar que dibuja el salto. Al final se ve el resultado durante 450 ms antes de activar la práctica. Volver a Inicio cancela la demostración; repetir sigue siendo voluntario.
- **TP-3 · Accesibilidad:** si el dispositivo prefiere movimiento reducido, se conserva la muestra estática breve, sin lápiz animado. No cambian el progreso, la voz, los dibujos, los controles de trazo, las traducciones ni el orden de las actividades.

Evidencia: `tests/browser-trace-pace.mjs` (TP-1–TP-3: número 1, vocal A y círculo, pausas, salida y muestra estática), `tests/browser-friendly.mjs` (ambos modos de movimiento y repetición), `tests/browser-lessons.mjs` (lecciones guiadas sin conexión) y `tests/browser-platform.mjs` (actualización desde v13).
