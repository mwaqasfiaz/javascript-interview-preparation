
// Day 7 — Event Loop Interview Practice


// Question 1 — Synchronous vs Asynchronous

console.log("First");

setTimeout(() => {
    console.log("Second");
}, 0);

console.log("Third");

// Output:
// First
// Third
// Second


// Question 2 — Promise vs setTimeout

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


// Question 3 — Multiple Microtasks

console.log("Start");

Promise.resolve().then(() => {
    console.log("Promise 1");
});

Promise.resolve().then(() => {
    console.log("Promise 2");
});

setTimeout(() => {
    console.log("Timer");
}, 0);

console.log("End");

// Output:
// Start
// End
// Promise 1
// Promise 2
// Timer


// Question 4 — Promise inside setTimeout

setTimeout(() => {
    console.log("Timer 1");

    Promise.resolve().then(() => {
        console.log("Promise");
    });

}, 0);

setTimeout(() => {
    console.log("Timer 2");
}, 0);

// Output:
// Timer 1
// Promise
// Timer 2


// Question 5 — Async / Await with Event Loop

console.log("A");

async function getUser(){
    console.log("B");

    const result = await Promise.resolve("C");

    console.log(result);
}

getUser();

console.log("D");

// Output:
// A
// B
// D
// C


// Question 6 — Combined Async JavaScript

console.log("Start");

setTimeout(() => {
    console.log("Timer");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise");
});

async function getData(){
    console.log("Inside function");

    const result = await Promise.resolve("Data received");

    console.log(result);
}

getData();

console.log("End");

// Output:
// Start
// Inside function
// End
// Promise
// Data received
// Timer


// Question 7 — Nested Microtasks

console.log("A");

Promise.resolve().then(() => {
    console.log("B");

    Promise.resolve().then(() => {
        console.log("C");
    });
});

Promise.resolve().then(() => {
    console.log("D");
});

console.log("E");

// Output:
// A
// E
// B
// D
// C


// Question 8 — Function Calls and Event Loop

function first(){
    console.log("First");

    setTimeout(() => {
        console.log("Timer");
    }, 0);

    Promise.resolve().then(() => {
        console.log("Promise");
    });
}

console.log("Start");

first();

console.log("End");

// Output:
// Start
// First
// End
// Promise
// Timer
