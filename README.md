# Number Guessing Game

[Juega a la demo en GitHub Pages](https://omiras.github.io/Number-Guessing-Game/).

Completa `app.js` para crear un juego de adivinanzas. El HTML y el CSS están preparados. En el código inicial ya tienes `numeroAleatorio`, `numerosProbados` e `intentosRestantes`. La rama `solution` contiene la versión resuelta para la demo.

## Qué debe hacer

1. Generar un número entero secreto entre 1 y 100 al comenzar cada partida.
2. Leer el intento de `#guessField` al enviar `#guess-form` con el botón o con Enter, sin recargar la página.
3. Registrar cada intento válido en `#previous-guesses` y actualizar en `#remaining-guesses` cuántos quedan de los 10 iniciales.
4. Indicar en `#message` si el intento es demasiado alto, demasiado bajo o correcto.
5. Terminar al acertar o tras 10 fallos. Si se agotan los intentos, mostrar el número secreto. Deshabilitar el campo y el envío y mostrar el botón de nueva partida.
6. Al reiniciar, elegir otro número aleatorio, recuperar los 10 intentos y limpiar el historial y el mensaje.

## Pistas

El campo numérico usa `required`, `min` y `max`. Escucha `submit` en el formulario para aprovechar esa validación y llama a `event.preventDefault()` dentro del listener.

Lee el campo con `.value` y convierte el texto con `Number()`. Guarda el número secreto y el historial de intentos entre envíos. Usa `.textContent` para actualizar las salidas. Comprueba el acierto antes de decidir si se han agotado los intentos.

Prueba los límites 1 y 100, un campo vacío, un envío con Enter, un acierto en el décimo intento y el reinicio después de perder.

## Ayuda con IA

Copia y pega **todo** el contenido de [PROMPT-PARA-IA.md](PROMPT-PARA-IA.md) antes de preguntar. Te dará pistas para construir tu propia solución.
