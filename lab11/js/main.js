"use strict";

// Завдання 1. Іменована функція
function findMax(a, b) {
    return a > b ? a : b;
}

// Завдання 2. Функціональний вираз
const subtract = function(a, b) {
    return a - b;
};

// Завдання 3. Стрілкова функція
const sqrt = n => Math.sqrt(n);

// Завдання 4. Рекурсивна сума геометричної прогресії
function geometricProgression(n, a, r) {
    if (!Number.isInteger(n) || n < 0 || n > 1000) {
        throw new RangeError("n має бути цілим числом від 0 до 1000");
    }

    // Базовий випадок: сума нульової кількості членів дорівнює 0.
    if (n === 0) {
        return 0;
    }

    // Перший член плюс сума решти n - 1 членів.
    return a + geometricProgression(n - 1, a * r, r);
}

// Завдання 5. Функція-замикання
function createDivider(divisor) {
    if (divisor === 0) {
        throw new RangeError("Ділити на нуль не можна");
    }

    return function(number) {
        return number / divisor;
    };
}

// Завдання 6*. Функція з колбеком
function processSet(set, callback) {
    set.forEach(element => {
        callback(element);
    });
}

// Виведення результатів на сторінку та в консоль.
function print(message) {
    console.log(message);
    document.getElementById("result").textContent += message + "\n";
}

// Перевірка всіх завдань
print("1. findMax(12, 7) = " + findMax(12, 7)); // 12
print("2. subtract(15, 6) = " + subtract(15, 6)); // 9
print("3. sqrt(81) = " + sqrt(81)); // 9
print("4. geometricProgression(4, 2, 3) = " + geometricProgression(4, 2, 3)); // 80

const divideBy2 = createDivider(2);
const divideBy5 = createDivider(5);

print("5. divideBy2(20) = " + divideBy2(20)); // 10
print("   divideBy5(20) = " + divideBy5(20)); // 4

print("6*. Квадрати елементів множини Set:");
const numbers = new Set([1, 2, 3, 4, 5]);

processSet(numbers, number => {
    print(number + "² = " + number * number);
});
