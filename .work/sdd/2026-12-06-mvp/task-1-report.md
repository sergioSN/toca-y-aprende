# Evidencia de v1
| Criterio | Evidencia |
|---|---|
| TA-1 | Chromium móvil simulado, 320×640 y 390×640: tres entradas, controles grandes de 72 px o más, sin desbordamiento horizontal. |
| TA-2 | `tests/game.test.mjs`: alternativas únicas, aparición del 10, los cinco objetivos vocálicos y progresión sin depender de la edad. |
| TA-3 | Chromium: cinco retos y final, errores sin avanzar, botón Siguiente, volver a Inicio y restaurar el foco. Se completaron las tres rondas en ambas anchuras. |
| TA-4 | 31 recursos en caché desde la subruta; tres rondas, voz y repetición con el navegador sin red; 21 MP3 decodificados con FFmpeg (133 997 bytes); respuesta de intervalo 206 y sin peticiones a otros orígenes. |
| TA-5 | Teclado Enter/Escape, foco al salir, nombres accesibles y controles de toque. Las tres modalidades muestran el objetivo con un modelo visual. |

Gate: 6 pruebas unitarias, sintaxis y navegador. Preflight: 14 archivos de
harness verificados en d496bb738c588225f47d0b56a5c4cfdc1d16feb1.
No se probó en teléfono físico ni con menores; queda la prueba de uso familiar.
