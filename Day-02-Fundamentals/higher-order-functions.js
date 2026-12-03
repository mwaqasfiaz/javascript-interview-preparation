
// ==================== HIGHER-ORDER FUNCTIONS ====================

// A Higher-Order Function (HOF) is a function that either:
// 1. Accepts another function as an argument.
// 2. Returns another function.


// 1. A Function That Accepts Another Function

function calculate(a, b, operation) {
    return operation(a, b);
}

function multiply(x, y) {
    return x * y;
}

const result = calculate(5, 4, multiply);

console.log(result); // 20

// calculate is a higher-order function because it accepts
// another function through its operation parameter.


// 2. A Function That Returns Another Function

function createGreeting() {
    return function () {
        console.log("Welcome!");
    };
}

const greet = createGreeting();

greet();

// createGreeting returns a function that can be called later.


// 3. Callback vs Higher-Order Function

function sayHello() {
    console.log("Hello!");
}

function execute(callback) {
    callback();
}

execute(sayHello);

// sayHello is the callback.
// execute is the higher-order function.


// 4. A Function Can Have Different Roles

function greeting() {
    console.log("Hello!");
}

function execute(callback) {
    callback();
}

function process(task) {
    task(greeting);
}

execute(greeting);
process(execute);

// execute acts as a higher-order function when it receives greet.
// execute acts as a callback when it is passed to process.
// process is also a higher-order function.

// Output:
// Hello!
// Hello!


// 5. Array Methods as Higher-Order Functions

const numbers = [1, 2, 3, 4, 5];

// map() transforms each element and returns a new array.

const doubledNumbers = numbers.map(num => num * 2);

console.log(doubledNumbers); // [2, 4, 6, 8, 10]


// filter() returns a new array containing elements
// that satisfy the given condition.

const largeNumbers = numbers.filter(num => num > 3);

console.log(largeNumbers); // [4, 5]


// forEach() executes a callback for every element.
// It does not return a new array.

const forEachResult = numbers.forEach(num => {
    console.log(num);
});

console.log(forEachResult); // undefined


// 6. Quick Comparison

// map()     -> transforms elements and returns a new array.
// filter()  -> selects matching elements and returns a new array.
// forEach() -> performs an operation for each element and returns undefined.
