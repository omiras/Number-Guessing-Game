let form = document.querySelector("#guess-form");
let guessField = document.querySelector("#guessField");
let submitButton = document.querySelector("#subt");
let history = document.querySelector("#previous-guesses");
let remainingDisplay = document.querySelector("#remaining-guesses");
let message = document.querySelector("#message");
let restartButton = document.querySelector("#restart");

let numeroAleatorio;
let numerosProbados;
let intentosRestantes;

function startGame() {
    numeroAleatorio = Math.floor(Math.random() * 100) + 1;
    numerosProbados = [];
    intentosRestantes = 10;

    history.textContent = "";
    remainingDisplay.textContent = intentosRestantes;
    message.textContent = "";
    guessField.value = "";
    guessField.disabled = false;
    submitButton.disabled = false;
    restartButton.hidden = true;
}

function endGame() {
    guessField.disabled = true;
    submitButton.disabled = true;
    restartButton.hidden = false;
    restartButton.focus();
}

form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (guessField.disabled) return;

    let guess = Number(guessField.value);
    numerosProbados.push(guess);
    intentosRestantes--;
    history.textContent = numerosProbados.join(", ");
    remainingDisplay.textContent = intentosRestantes;
    guessField.value = "";

    if (guess === numeroAleatorio) {
        message.textContent = "¡Has acertado!";
        endGame();
    } else if (intentosRestantes === 0) {
        message.textContent = `Se acabaron los intentos. El número era ${numeroAleatorio}.`;
        endGame();
    } else if (guess < numeroAleatorio) {
        message.textContent = "El número secreto es mayor. ¡Prueba otra vez!";
    } else {
        message.textContent = "El número secreto es menor. ¡Prueba otra vez!";
    }

    if (!guessField.disabled) guessField.focus();
});

restartButton.addEventListener("click", function () {
    startGame();
    guessField.focus();
});

startGame();
