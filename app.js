let form = document.querySelector("#guess-form");
let guessField = document.querySelector("#guessField");
let submitButton = document.querySelector("#subt");
let history = document.querySelector("#previous-guesses");
let remainingDisplay = document.querySelector("#remaining-guesses");
let message = document.querySelector("#message");
let restartButton = document.querySelector("#restart");

let secretNumber;
let guesses;
let remainingAttempts;

function startGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    guesses = [];
    remainingAttempts = 10;

    history.textContent = "";
    remainingDisplay.textContent = remainingAttempts;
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
    guesses.push(guess);
    remainingAttempts--;
    history.textContent = guesses.join(", ");
    remainingDisplay.textContent = remainingAttempts;
    guessField.value = "";

    if (guess === secretNumber) {
        message.textContent = "You guessed correctly!";
        endGame();
    } else if (remainingAttempts === 0) {
        message.textContent = `Game over! The number was ${secretNumber}.`;
        endGame();
    } else if (guess < secretNumber) {
        message.textContent = "Too low! Try again.";
    } else {
        message.textContent = "Too high! Try again.";
    }

    if (!guessField.disabled) guessField.focus();
});

restartButton.addEventListener("click", function () {
    startGame();
    guessField.focus();
});

startGame();
