# v2 · Un cuento que se toca, sin complicar el juego

Problema: en un Xiaomi no apareció la instalación y la locución no se oye tan
bien como en LeoCartas. La v1 tiene dibujos funcionales, pero parecen una ficha.
[Estudio comparativo y decisiones](../mercado-infantil.md).

- **V2-1**: acceso discreto «Instalar» en portada, fuera de las tres puertas.
  Si el navegador ofrece la instalación, pedirla solo al pulsar. De lo contrario,
  mostrar ayuda visible para abrir en Chrome/Safari y utilizar su menú.
  No prometer instalación automática ni abrir avisos sin una acción.
- **V2-2**: hablar en español con voz del dispositivo solo si se anuncia como
  local. Usar los clips propios si no hay voz local o la locución falla. Sin
  servicios de voz en la nube, permisos ni cambio de idioma. Mantener el altavoz
  y el modelo visual. Ignorar callbacks obsoletos al salir o cambiar de reto.
- **V2-3**: una tortuga original y tres pequeñas escenas. Sin adornos dentro de
  las opciones que oculten la figura, cantidad o vocal. Mantenemos dos opciones
  iniciales, acciones de 72 px y juego de solo tocar. Sin añadir pantallas previas.
- **V2-4**: cuando haya una versión nueva, mostrar «Actualizar app» solo en
  Inicio, no interrumpir una ronda. Pulsar activa y recarga conservando la
  capacidad offline y sin limpiar los demás juegos del dominio.

Sergio decide publicar y valida con móvil real; implementación resuelve estética
y estados reversibles. Se descartan monigotes multiplicados, catálogos, recompensas
que alarguen la sesión, reconocimiento de voz o depender de síntesis remota.
Aceptación adulta: un peque encuentra un juego sin leer y repite la consigna;
en Chrome físico comprobar instalación, audio con/sin voz local y actualización de
una PWA instalada. Un navegador simulado no valida estas interacciones del sistema.
