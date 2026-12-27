"use strict";

// Введення числа з перевіркою. Cancel завершує введення.
function readNumber(message, check = () => true) {
    let input;
    let number;

    do {
        input = prompt(message);
        if (input === null) return null;

        number = Number(input.trim().replace(",", "."));

        if (input.trim() !== "" && Number.isFinite(number) && check(number)) {
            return number;
        }

        alert("Введіть коректне число.");
    } while (true);
}

function show(text) {
    console.log(text);
    document.getElementById("result").textContent = text;
}

// Завдання 1. Матриця з цифр 1 та 0.
function task1() {
    const n = readNumber("Введіть розмір матриці n (1–100):",
        value => Number.isInteger(value) && value >= 1 && value <= 100);
    if (n === null) return;

    let matrix = "";

    for (let i = 0; i < n; i++) {
        let row = "";

        for (let j = 0; j < n; j++) {
            row += (i + j) % 2 === 0 ? "1" : "0";
            if (j < n - 1) row += " ";
        }

        matrix += row + "\n";
    }

    show(matrix);
}

// Завдання 2. Геометрична прогресія та сума її членів.
function task2() {
    const a = readNumber("Введіть перший член a:");
    if (a === null) return;

    const r = readNumber("Введіть знаменник прогресії r:");
    if (r === null) return;

    const n = readNumber("Введіть кількість членів n (1–1000):",
        value => Number.isInteger(value) && value >= 1 && value <= 1000);
    if (n === null) return;

    let sum = 0;
    let term = a;
    let series = "";

    for (let i = 0; i < n; i++) {
        sum += term;

        if (!Number.isFinite(term) || !Number.isFinite(sum)) {
            alert("Результат перевищує допустимий діапазон чисел JavaScript.");
            return;
        }

        if (i > 0) series += ", ";
        series += term;
        term *= r;
    }

    show("Числовий ряд: " + series + "\nСума S = " + sum);
    alert("Сума S = " + sum);
}

// Завдання 3. Калькулятор у циклі while(true).
function task3() {
    document.getElementById("result").textContent = "";

    while (true) {
        let operation = prompt("Введіть операцію (+, -, *, /, %) або end для виходу:");
        if (operation === null) break;

        operation = operation.trim().toLowerCase();
        if (operation === "end") break;

        if (!["+", "-", "*", "/", "%"].includes(operation)) {
            alert("Невідома операція.");
            continue;
        }

        const a = readNumber("Введіть перше число:");
        if (a === null) break;

        const b = readNumber("Введіть друге число:");
        if (b === null) break;

        let result;

        switch (operation) {
            case "+":
                result = a + b;
                break;
            case "-":
                result = a - b;
                break;
            case "*":
                result = a * b;
                break;
            case "/":
                if (b === 0) {
                    alert("Ділити на нуль не можна.");
                    continue;
                }
                result = a / b;
                break;
            case "%":
                if (b === 0) {
                    alert("Не можна знайти остачу від ділення на нуль.");
                    continue;
                }
                result = a % b;
                break;
        }

        if (!Number.isFinite(result)) {
            alert("Результат перевищує допустимий діапазон чисел.");
            continue;
        }

        const answer = a + " " + operation + " " + b + " = " + result;
        console.log(answer);
        document.getElementById("result").textContent += answer + "\n";
        alert(answer);
    }

    console.log("Роботу калькулятора завершено.");
}

document.getElementById("matrix").addEventListener("click", task1);
document.getElementById("series").addEventListener("click", task2);
document.getElementById("calculator").addEventListener("click", task3);
