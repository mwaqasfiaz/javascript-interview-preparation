
// JavaScript is a high-level programming language used primarily
// to make websites interactive and dynamic.
// It adds behavior and allows pages to respond to user actions
// without reloading.

// Created by Brendan Eich in 1995.

// JavaScript is dynamically typed, meaning we don't have to
// explicitly declare the data type of a variable.

// ==================== Data Types ====================

// A data type defines what kind of value we are working with.

// let name = "Waqas";    // String
// let age = 20;          // Number
// let isStudent = true;  // Boolean
// let result;            // Undefined

// JavaScript has two broad categories of data types:
// 1. Primitive
// 2. Reference

// ==================== Primitive Data Types ====================

// JavaScript has seven primitive data types:

// String:    "Hello"
// Number:    100, 3.14
// Boolean:   true, false
// Undefined: undefined
// Null:      null
// BigInt:    100n
// Symbol:    Symbol("id")

// Practicing typeof with different data types:

// String
let name = "Vicky";
console.log(typeof name);

// Number
let num1 = 34;
console.log(typeof num1);

// Boolean
let isStudent = true;
console.log(typeof isStudent);

// Undefined
let value;
console.log(typeof value);

// Null
let result = null;
console.log(typeof result); // "object" (a historical JavaScript quirk)

// BigInt
let integer = 1278n;
console.log(typeof integer);

// Symbol
let id1 = Symbol("id-1");
let id2 = Symbol("id-2");

console.log(id1);
console.log(typeof id1);

// ==================== Primitive Values ====================

// Primitive values are immutable.
// When we assign one primitive variable to another,
// its value is copied independently.

let a = 10;
let b = a;

b = 50;

console.log(a); // 10
console.log(b); // 50

// Changing b doesn't affect a.

// ==================== Reference Types ====================

// Common reference types include objects, arrays and functions.

// Example:

let user1 = {
    name: "Waqas"
};

let user2 = user1;

user2.name = "Ali";

console.log(user1.name); // Ali
console.log(user2.name); // Ali

// Both variables refer to the same object.
// The reference is copied, not the object itself.

// JavaScript passes arguments by value. In the case of objects,
// the copied value is a reference to the same object.

// Another example:

const user = {
    isStudent: false
};

let user3 = user;

console.log(user3.isStudent); // false

user3.isStudent = true;

console.log(user3.isStudent); // true
console.log(user.isStudent);  // true

// Changing the object through user3 also affects user,
// because both variables refer to the same object.
