const display = document.getElementById("display");

/* Calculator Functions */

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {

    try {

        let expression = display.value;
        let result = eval(expression);

        display.value = result;

        let li = document.createElement("li");
        li.textContent = expression + " = " + result;

        document
            .getElementById("historyList")
            .prepend(li);

    } catch {
        display.value = "Error";
    }
}

/* Keyboard Support */

document.addEventListener("keydown", (event) => {

    const key = event.key;

    if (
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "."
    ) {
        display.value += key;
    }

    else if (key === "Enter") {
        calculate();
    }

    else if (key === "Backspace") {
        deleteLast();
    }

    else if (key === "Escape") {
        clearDisplay();
    }

});

/* Theme Toggle */

const themeBtn =
    document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeBtn.innerHTML = "☀️ Light Mode";
    } else {
        themeBtn.innerHTML = "🌙 Dark Mode";
    }

});

/* Clear History */

document
    .getElementById("clearHistoryBtn")
    .addEventListener("click", () => {

        if (confirm("Clear all calculation history?")) {

            document
                .getElementById("historyList")
                .innerHTML = "";

        }

    });

/* Button Tap Sound */

function playClickSound() {

    const audioContext =
        new (window.AudioContext ||
            window.webkitAudioContext)();

    const oscillator =
        audioContext.createOscillator();

    const gainNode =
        audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.type = "triangle";
    oscillator.frequency.value = 600;

    gainNode.gain.setValueAtTime(
        0.08,
        audioContext.currentTime
    );

    gainNode.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + 0.1
    );

    oscillator.start();
    oscillator.stop(
        audioContext.currentTime + 0.1
    );
}

document.querySelectorAll("button")
    .forEach(button => {

        button.addEventListener("click", () => {

            playClickSound();

        });

    });