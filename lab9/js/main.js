"use strict";

/*
 * Лабораторна робота №9.
 * Очікувані результати та пояснення наведені у коментарях.
 * try...catch дозволяє дослідити очікувані помилки,
 * не перериваючи виконання наступних завдань.
 */

// Завдання 1. Hoisting
console.group("Завдання 1. Hoisting");

console.log(a); // undefined: var ініціалізується до виконання коду.
var a = 10;

try {
    console.log(b); // ReferenceError: b ще не ініціалізовано (TDZ).
} catch (error) {
    console.log(error.name + ": " + error.message);
}
let b = 20;

try {
    console.log(c); // ReferenceError: c ще не ініціалізовано (TDZ).
} catch (error) {
    console.log(error.name + ": " + error.message);
}
const c = 30;

console.groupEnd();

// Завдання 2. Область видимості
console.group("Завдання 2. Область видимості");

function testScope() {
    if (true) {
        var x = 5;
        let y = 10;
        const z = 15;
    }

    console.log(x); // 5: var має функціональну область видимості.

    try {
        console.log(y); // ReferenceError: y недоступна поза блоком.
    } catch (error) {
        console.log(error.name + ": " + error.message);
    }

    try {
        console.log(z); // ReferenceError: z недоступна поза блоком.
    } catch (error) {
        console.log(error.name + ": " + error.message);
    }
}

testScope();
console.groupEnd();

// Завдання 3. Приведення типів
console.group("Завдання 3. Приведення типів");

console.log(5 + "5");       // "55": число перетворюється на рядок.
console.log("5" - 2);       // 3: рядок перетворюється на число.
console.log(true + false); // 1: true = 1, false = 0.
console.log(null + 1);      // 1: null перетворюється на 0.
console.log(undefined + 1); // NaN: undefined перетворюється на NaN.
console.log(0 == false);    // true: порівняння з приведенням типів.
console.log(0 === false);   // false: типи number і boolean різні.

console.groupEnd();

// Завдання 4. const та Object.freeze()
console.group("Завдання 4. const та Object.freeze()");

const person = {
    name: "John",
    age: 30
};

person.age = 31;
person.city = "New York";

console.log({ ...person });
// { name: "John", age: 31, city: "New York" }
// const не забороняє змінювати властивості об'єкта.

try {
    person = { name: "Alice", age: 25 };
    // TypeError: не можна присвоїти нове значення змінній const.
} catch (error) {
    console.log(error.name + ": " + error.message);
}

Object.freeze(person);

try {
    person.age = 32;
    // TypeError у строгому режимі: властивість заморожена.
} catch (error) {
    console.log(error.name + ": " + error.message);
}

try {
    person.country = "USA";
    // TypeError у строгому режимі: не можна додати властивість.
} catch (error) {
    console.log(error.name + ": " + error.message);
}

console.log(person);
// { name: "John", age: 31, city: "New York" }
console.log(Object.isFrozen(person)); // true

console.groupEnd();

// Завдання 5. Визначення типу значення
console.group("Завдання 5. Визначення типу значення");

function checkType(value) {
    return typeof value;
}

console.log(checkType(10));          // "number"
console.log(checkType("Hello"));     // "string"
console.log(checkType(null));        // "object" (особливість typeof).
console.log(checkType(true));        // "boolean"
console.log(checkType(undefined));   // "undefined"
console.log(checkType(Symbol("id"))); // "symbol"
console.log(checkType(10n));         // "bigint"
console.log(checkType({}));          // "object"
console.log(checkType([1, 2, 3]));   // "object"
console.log(checkType(function () {})); // "function"

console.groupEnd();
