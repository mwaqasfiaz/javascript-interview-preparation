
// ==================== Type Conversion and Coercion ====================

// Both involve changing a value from one data type to another.

// ==================== Type Conversion (Explicit) ====================

// Type conversion means manually changing a value's data type.

let age = "20";

console.log(typeof age); // string

let result = Number(age);

console.log(typeof result); // number

// ==================== Type Coercion (Implicit) ====================

// Type coercion happens when JavaScript automatically
// converts a value from one data type to another.

let result1 = "20" + 5;

console.log(result1);        // "205"
console.log(typeof result1); // string

let result2 = "20" - 5;

console.log(result2);        // 15
console.log(typeof result2); // number

// Conversion = You do it manually.
// Coercion = JavaScript does it automatically.

// ==================== Conversion Methods ====================

let num1 = Number("25");
let num2 = String(25);
let num3 = Boolean(1);
let num4 = parseInt("25px");
let num5 = parseFloat("2.5");

console.log(typeof num1); // number
console.log(typeof num2); // string
console.log(typeof num3); // boolean
console.log(typeof num4); // number
console.log(typeof num5); // number

console.log(num4); // 25
console.log(num5); // 2.5

// ==================== Loose and Strict Equality ====================

// == Loose equality: compares values and may perform
// type coercion before comparing.

// === Strict equality: compares both value and data type
// without performing type coercion.

console.log(5 == "5");  // true
console.log(5 === "5"); // false

// ==================== Truthy and Falsy Values ====================

// JavaScript treats values as truthy or falsy
// when evaluating them in a Boolean context,
// such as an if condition.

// ==================== Falsy Values ====================

// These are the eight falsy values:

// false
// 0
// -0
// 0n
// ""
// null
// undefined
// NaN

// Everything else is truthy.

// ==================== Truthy Values ====================

if ("hello") {
    console.log("runs");
}

if ({}) {
    console.log("curly runs");
}

if ([]) {
    console.log("Braces run");
}

// ==================== Practice ====================

let username = "";

if (username) {
    console.log("Welcome!");
} else {
    console.log("Username is missing!");
}

// Even "0" is truthy because it is a non-empty string.

if ("0") {
    console.log("Yes");
} else {
    console.log("No");
}

// Empty arrays are also truthy.

if ([]) {
    console.log("True");
} else {
    console.log("False");
}

// ==================== Boolean Conversion ====================

console.log(Boolean(""));      // false
console.log(Boolean(" "));     // true
console.log(Boolean(0));       // false
console.log(Boolean("false")); // true

// A non-empty string is truthy, regardless of its content.

// ==================== typeof Practice ====================

console.log(typeof []); // object
console.log(typeof {}); // object
console.log(typeof ""); // string

// typeof [] returns "object", not "array".

// ==================== Additional Practice ====================

let classification = "";

if (classification) {
    console.log("true");
} else {
    console.log("false");
}

console.log(Boolean(""));
console.log(Boolean(" "));

console.log(String(""));
console.log(String(" "));
