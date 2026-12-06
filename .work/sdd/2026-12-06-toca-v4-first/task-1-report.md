# Evidencia v4 desde cero
- F1: `tests/lesson.test.mjs` prueba orden 1–9, círculo/cuadrado/triángulo,
  A/E/I/O/U y contraste solo con lo visto. Los juegos libres no aparecen
  hasta abrir Para familias → Más juegos.
- F2: `tests/browser-lessons.mjs` completa los 17 símbolos en ambas anchuras:
  modelado inicial, dos opciones, ejemplo al equivocarse y reintento sin penalizar.
- F3: en Chromium móvil 320 y 390 px se dibuja con eventos de dedo simulado,
  se ve el ejemplo y se avanza al primer toque tras dibujar. Validamos movimiento
  reducido y animación normal. No se puntúa ni se guarda tinta.
- F4: 62 recursos precargados, audio y tres lecciones completas sin red,
  continuidad tras volver a Inicio/recargar, y v3→v4 con activación voluntaria
  sin interrumpir una ronda. Los tres juegos anteriores también pasan su gate.

13 unitarias, sintaxis, revisión de diff; harness fijado d496bb7, 14 archivos.
Pendiente la observación de una sesión real con un peque, y la voz/instalación
en Xiaomi. Los resultados son pruebas de la app, no de aprendizaje.
