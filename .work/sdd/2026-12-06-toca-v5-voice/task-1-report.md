# Validación candidata v5
- VO-1: 48 clips verificados con FFmpeg (469 392 B, 1,03–3,72 s); modelo y
  JSON fijados por SHA-256. Chromium reproduce el archivo local hasta el final
  aun sin red y si acceder a la voz del sistema produce un error deliberado.
- VO-2: prueba unitaria de doble toque, aviso secundario, cancelación de pista
  antigua, error y bloqueo de carga. El altavoz no reinicia un clip en marcha y
  sí lo repite al terminar; comprobado en navegador. No presupone causa exacta de
  los cortes en Xiaomi.
- VO-3: portada examinada a 390 px; Chromium encuentra tres cifras y cinco
  vocales independientemente de color o etiquetas.
- VO-4: cancelar conserva el progreso. Confirmar borra sólo tres claves y
  vuelven a verse 1, círculo y A. No se toca otro dato del navegador.

Gate: 14 unitarias, sintaxis, FFmpeg, actualización desde v4, recorrido guiado
sin conexión y tres juegos libres en 320/390 px. Pendiente comprobar timbre y
cortes en móvil físico. Harness d496bb7 verificado en 14 archivos.
