let display = document.getElementById("result");
let previous = document.getElementById("previous");

let first = "";
let operator = "";
let current = "";
let newNumber = false;

function updateDisplay() {
    display.innerText = current || "0";
}

// Number buttons
document.querySelectorAll("[data-number]").forEach(button => {
    button.onclick = () => {
        if (current === "Error") {
            current = "";
            first = "";
            operator = "";
            previous.innerText = "";
        }

        if (newNumber) {
            current = "";
            newNumber = false;
        }

        // একাধিক শুরুতে 0 আটকানো
        if (button.dataset.number === "0" && current === "0") return;
        if (current === "0" && button.dataset.number !== ".") {
            current = button.dataset.number;
        } else {
            current += button.dataset.number;
        }

        updateDisplay();
    };
});

// Operator buttons
document.querySelectorAll("[data-operator]").forEach(button => {
    button.onclick = () => {
        if (current === "" || current === "Error") return;

        if (first !== "" && operator !== "" && !newNumber) {
            calculate();
            if (current === "Error") return;
        }

        first = current;
        operator = button.dataset.operator;

        previous.innerText = first + " " + operator;
        current = "";
        newNumber = false;
    };
});

function calculate() {
    if (first === "" || operator === "" || current === "" || current === "Error") return;

    let a = Number(first);
    let b = Number(current);
    let answer;

    if (operator === "+") answer = a + b;
    else if (operator === "-") answer = a - b;
    else if (operator === "*") answer = a * b;
    else if (operator === "/") {
        answer = b === 0 ? "Error" : a / b;
    }

    previous.innerText = first + " " + operator + " " + current + " =";
    current = typeof answer === "number" ? String(Number(answer.toFixed(10))) : answer;
    updateDisplay();

    first = "";
    operator = "";
    newNumber = true;
}

// Action buttons
document.querySelectorAll("[data-action]").forEach(button => {
    button.onclick = () => {
        let action = button.dataset.action;

        if (action === "clear") {
            current = "";
            first = "";
            operator = "";
            newNumber = false;
            previous.innerText = "";
            display.innerText = "0";
        }

        else if (action === "delete") {
            if (current === "Error" || newNumber) return;
            current = current.slice(0, -1);
            updateDisplay();
        }

        else if (action === "decimal") {
            if (current === "Error") current = "";
            if (newNumber) {
                current = "0";
                newNumber = false;
            }
            if (current === "") {
                current = "0.";
            } else if (!current.includes(".")) {
                current += ".";
            }
            updateDisplay();
        }

        else if (action === "percent") {
            if (current === "" || current === "Error") return;

            let num = Number(current);
            let base = Number(first);

            // অপারেশন থাকলে base-এর শতাংশ হিসাব করবে, নাহলে সরাসরি / 100
            if (first !== "" && (operator === "+" || operator === "-")) {
                num = (base * num) / 100;
            } else {
                num = num / 100;
            }

            current = String(Number(num.toFixed(10)));
            newNumber = false;
            updateDisplay();
        }

        else if (action === "sign") {
            if (current === "" || current === "0" || current === "Error") return;
            current = String(Number(current) * -1);
            updateDisplay();
        }

        else if (action === "calculate") {
            calculate();
        }
    };
});

document.addEventListener("keydown", function (event) {
    let key = event.key;

    if (key >= "0" && key <= "9") {
        document.querySelector(`[data-number="${key}"]`)?.click();
    } else if (["+", "-", "*", "/"].includes(key)) {
        document.querySelector(`[data-operator="${key}"]`)?.click();
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        document.querySelector('[data-action="calculate"]')?.click();
    } else if (key === "Backspace") {
        document.querySelector('[data-action="delete"]')?.click();
    } else if (key === "Escape") {
        document.querySelector('[data-action="clear"]')?.click();
    } else if (key === ".") {
        document.querySelector('[data-action="decimal"]')?.click();
    } else if (key === "%") {
        document.querySelector('[data-action="percent"]')?.click();
    }
});