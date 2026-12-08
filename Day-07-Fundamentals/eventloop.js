
// Day 7 — Event Loop & APIs


// Call Stack

// The Call Stack is where JavaScript keeps track of
// which function is currently executing.

// It executes functions and follows LIFO
// (Last In, First Out).

function first(){
    console.log("Hello");
}

function second(){
    first();
    console.log("Second");
}

second();


// Function Definition vs Function Call

// Defining a function doesn't execute it.
// Calling a function starts its execution.

function greet(){
    console.log("Hello!");
}

greet();


// Call Stack Example

function one(){
    console.log("A");
    two();
    console.log("B");
}

function two(){
    console.log("C");
}

one();

// Output:
// A
// C
// B


// Web APIs

// JavaScript itself doesn't handle everything.
// The browser provides additional features called Web APIs.

// Examples:
// - setTimeout() — schedules a callback.
// - fetch() — makes network requests.
// - DOM APIs — interact with HTML elements.
// - localStorage — stores browser data.


// setTimeout Example

console.log("First");

setTimeout(() => {
    console.log("Second");
}, 2000);

console.log("Third");

// Output:
// First
// Third
// Second


// Callback Queue (Task Queue)

// The Callback Queue stores callbacks from asynchronous
// operations after they become ready to execute.

// A callback cannot execute while the Call Stack is busy.

console.log("First");

setTimeout(() => {
    console.log("Second");
}, 0);

console.log("Third");

// Output:
// First
// Third
// Second


// Microtask Queue

// Promise callbacks are placed in the Microtask Queue.
// Microtasks have priority over normal Task Queue callbacks.

console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

Promise.resolve().then(() => {
    console.log("C");
});

console.log("D");

// Output:
// A
// D
// C
// B


// Event Loop

// The Event Loop coordinates execution between
// the Call Stack and the available queues.

// Simplified execution:
// 1. Synchronous code executes first.
// 2. Microtasks are processed.
// 3. The next task is executed.

// Important:
// The Event Loop doesn't execute functions itself.
// It coordinates when queued callbacks can run.


// Important Concepts

// Call Stack → Executes JavaScript functions.
// Web APIs → Provide additional browser capabilities.
// Callback Queue → Holds eligible task callbacks.
// Microtask Queue → Holds Promise callbacks.
// Event Loop → Coordinates callback execution.


// Promise inside setTimeout

setTimeout(() => {
    console.log("Timer");

    Promise.resolve().then(() => {
        console.log("Promise");
    });

}, 0);

setTimeout(() => {
    console.log("Second Timer");
}, 0);

// Output:
// Timer
// Promise
// Second Timer


// Async / Await and Event Loop

async function getData(){
    console.log("Inside function");

    const result = await Promise.resolve("Data received!");

    console.log(result);
}

console.log("Before function");

getData();

console.log("After function");

// Output:
// Before function
// Inside function
// After function
// Data received!

