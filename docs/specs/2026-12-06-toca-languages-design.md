# Idiomas de Toca y aprende
Sergio pidió castellano, valenciano e inglés para la misma práctica de
Infantil. Selector en Inicio, sin cuentas, sin alterar los tres recorridos.
Castellano por defecto; la familia elige idioma y queda en ese navegador.
Una sola ruta de progreso por actividad: cambiar de idioma no borra el avance.

- ID-1: Inicio, lecciones, ayudas y controles cambian de idioma.
- ID-2: consignas empaquetadas en los tres idiomas disponibles sin red;
  valenciano con un modelo que identifica explícitamente el acento valenciano.
  No usar una voz del sistema ni anunciar un acento sin validación.
- ID-3: el idioma se conserva al recargar; la puntuación y navegación no
  cambian. Compartir envía solo el enlace público. Sin llamadas externas.

Responsable: Sergio autoriza publicación. Revisar muestras de locución y
vocabulario antes de aprobar. Inglés: nombres de las letras, no un curso de
fonética. Valenciano: uso familiar y escolar, sin prometer todas las variantes.

- ID-4: tocar a Tito en Inicio presenta al personaje con su voz y un salto
  breve, respetando movimiento reducido. No se reproduce solo ni bloquea
  entrar al juego. La misma voz lee cada consigna; el botón de repetición
  de la lección muestra a Tito.
- ID-5: al terminar una ruta se muestra su meta y se anuncia por voz.
  El botón principal vuelve a Inicio. Repetir esa ruta es una acción
  separada; si se vuelve a abrir sin repetir, sigue mostrando la meta.

## Locuciones
Se conservan los MP3 originales de castellano y se añaden saludo y meta.
Valenciano: [BSC Matxa-TTS v2, voz Gina (6)](https://huggingface.co/BSC-LT/matxa-tts-v2-ca-multiaccent-graphemes/tree/00f32fa221aef52e0146422935bf87fc7d71db6f),
modelo con uso no comercial; la app es educativa, gratuita y sin anuncios.
El repositorio solo incluye las locuciones, no el modelo.
Inglés: [Piper Alba, en-GB](https://huggingface.co/rhasspy/piper-voices/blob/v1.0.0/en/en_GB/alba/medium/MODEL_CARD),
basada en [datos de University of Edinburgh, CC BY 4.0](https://datashare.ed.ac.uk/handle/10283/3270).
Los ejemplos de vocales no pretenden enseñar toda la fonética inglesa.
Los textos fuente están en `scripts/locale-prompts.json` y los hashes
del modelo en `scripts/locale-voice.py`. El orden del vocabulario se
consulta en `matcha/text/symbols.py` del [repositorio del BSC fijado](https://github.com/langtech-bsc/Matcha-TTS/tree/2e15c908f0acce72d4a8f0c0f8627c54fbe62fb2).
