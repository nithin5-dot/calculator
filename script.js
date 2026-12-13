
const display = document.getElementById("display");

let expression = "";
let justCalculated = false;

function updateDisplay() {
    display.value = expression || "0";
}

function appendValue(value) {
    if (justCalculated) {
        if (/[0-9.]/.test(value)) {
            expression = "";
        }
        justCalculated = false;
    }

    expression += value;
    updateDisplay();
}

function clearDisplay() {
    expression = "";
    justCalculated = false;
    updateDisplay();
}

function deleteLast() {
    expression = expression.slice(0, -1);
    justCalculated = false;
    updateDisplay();
}

function calculate() {
    if (!expression) return;

    try {
        if (!/^[0-9+\-*/%.()\s]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        const result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        expression = String(
            Number.parseFloat(result.toPrecision(12))
        );

        justCalculated = true;
        updateDisplay();

    } catch (error) {
        display.value = "Error";
        expression = "";
        justCalculated = false;
    }
}
