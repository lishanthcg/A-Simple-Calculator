const display = document.getElementById("display");

function appendToDisplay(input) {
    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

// Keyboard Support
document.addEventListener("keydown", function (event) {

    const key = event.key;

    // Numbers
    if (!isNaN(key)) {
        appendToDisplay(key);
    }

    // Operators
    else if (["+", "-", "*", "/", "."].includes(key)) {
        appendToDisplay(key);
    }

    // Enter = Calculate
    else if (key === "Enter") {
        event.preventDefault();
        calculate();
    }

    // Backspace = Delete last character
    else if (key === "Backspace") {
        deleteLast();
    }

    // Escape = Clear display
    else if (key === "Escape") {
        clearDisplay();
    }

    // Percentage
    else if (key === "%") {
        appendToDisplay("%");
    }
});