
// ==================== Hoisting ====================

// Hoisting is JavaScript's behavior of processing declarations
// before executing the code.

// ==================== var Hoisting ====================

console.log(a); // undefined

var a = 10;

// JavaScript processes the declaration first:
//
// var a;
// console.log(a); // undefined
// a = 10;

// ==================== let and const ====================

// let and const are also hoisted, but they cannot be
// accessed before their initialization.

// console.log(b); // ReferenceError
let b = 20;

// console.log(c); // ReferenceError
const c = 40;

// ==================== Temporal Dead Zone (TDZ) ====================

// TDZ is the period between entering a scope and initializing
// a let or const variable.

// Accessing the variable during this period causes a ReferenceError.

{
    // TDZ starts here.

    // console.log(value); // ReferenceError

    let value = 25;

    // TDZ ends after initialization.
}

// Quick summary:
//
// var: Hoisted and initialized with undefined.
// let: Hoisted but uninitialized.
// const: Hoisted but uninitialized.

// ==================== Function Declarations ====================

// Function declarations are fully hoisted,
// so we can call them before their declaration.

let result = greet();

console.log(result);

function greet() {
    return "Hello";
}

// ==================== Function Expressions ====================

// Function expressions follow the hoisting behavior
// of their variable declaration.

var sayHello = function () {
    console.log("Hello World!");
};

sayHello();

// ==================== TypeError Example ====================

// Calling a function expression before its assignment
// causes a TypeError because the variable is still undefined.

// var greetUser;
//
// greetUser(); // TypeError
//
// greetUser = function () {
//     console.log("HELLO");
// };

// JavaScript processes the var declaration first:
//
// var greetUser; // undefined
//
// greetUser();   // TypeError: greetUser is not a function
//
// greetUser = function () {
//     console.log("HELLO");
// };

// Function declarations are fully hoisted.
// Function expressions follow the hoisting behavior
// of their variable declarations.

// ==================== Common JavaScript Errors ====================

// ReferenceError:
// A variable doesn't exist or is accessed inside the TDZ.

// TypeError:
// An operation is invalid for the value's type.

// SyntaxError:
// Code violates JavaScript syntax rules.

// RangeError:
// A value is outside its permitted range.

// Example:

let age = "check";
console.log(age); // "check" (valid JavaScript)
