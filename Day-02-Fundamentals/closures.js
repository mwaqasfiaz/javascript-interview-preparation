
// ==================== CLOSURES ====================

// A closure allows an inner function to retain access
// to variables from its outer scope, even after the
// outer function has finished executing.


// 1. Basic Closure

function createStudent() {
    const name = "Waqas";

    function introduce() {
        console.log("My name is " + name);
    }

    return introduce;
}

const introduceStudent = createStudent();

introduceStudent();

// Output: My name is Waqas


// 2. Accessing an Outer Variable

function outer() {
    const age = 20;

    function inner() {
        console.log(age);
    }

    return inner;
}

const showAge = outer();

showAge();

// Output: 20


// 3. Updating a Variable Through a Closure

function createCounter() {
    let count = 0;

    function increment() {
        count++;
        console.log(count);
    }

    return increment;
}

const counter = createCounter();

counter(); // 1
counter(); // 2
counter(); // 3

// The inner function continues accessing and updating
// the same count variable after createCounter() finishes.


// 4. Separate Closures

function createIndependentCounter() {
    let count = 0;

    return function () {
        count++;
        console.log(count);
    };
}

const firstCounter = createIndependentCounter();
const secondCounter = createIndependentCounter();

firstCounter();  // 1
firstCounter();  // 2
secondCounter(); // 1

// Each call to createIndependentCounter() creates
// a separate count variable.


// 5. Returning a Value Instead of Printing It

function createCounterWithReturn() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const counterWithReturn = createCounterWithReturn();

console.log(counterWithReturn()); // 1
console.log(counterWithReturn()); // 2

// return sends the value back to the caller.
// Without an explicit return, the function returns undefined.
