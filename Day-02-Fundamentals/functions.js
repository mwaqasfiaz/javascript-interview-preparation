
// ==================== JAVASCRIPT FUNCTIONS ====================

// A function is a reusable block of code designed to perform a task.


// 1. Function Declaration

function greet() {
    console.log("Hello!");
}

greet();

// Function declarations can be called before their definition
// because JavaScript hoists them.


// 2. Function Execution Order

function sayHello() {
    console.log("Hello");
}

console.log("Start");
sayHello();
console.log("End");

// Output:
// Start
// Hello
// End


// 3. Function Expression

const welcome = function () {
    console.log("Welcome!");
};

welcome();

// A function expression stores a function in a variable.
// Unlike function declarations, let and const variables
// cannot be accessed before initialization.


// 4. Arrow Functions

const greetUser = () => {
    console.log("Hello from an arrow function!");
};

greetUser();

// Arrow functions provide a shorter way to write functions.


// 5. Parameters and Arguments

function greetPerson(name) {
    console.log("Hello " + name);
}

greetPerson("Waqas");

// name is the parameter.
// "Waqas" is the argument.


// 6. Default Parameters

function greetGuest(name = "Guest") {
    console.log("Hello " + name);
}

greetGuest();       // Hello Guest
greetGuest("Ali");  // Hello Ali

// Default parameters provide a fallback value
// when an argument is missing or undefined.

function calculateTotal(price, tax = 10) {
    return price + tax;
}

console.log(calculateTotal(100));     // 110
console.log(calculateTotal(100, 20)); // 120


// 7. Return vs console.log()

function add(a, b) {
    console.log(a + b);
}

const result = add(3, 4);

console.log(result);

// Output:
// 7
// undefined

// console.log() displays a value.
// return sends a value back to the place where the function was called.

// A function returns undefined if it has no explicit return statement.

function addNumbers(a, b) {
    return a + b;
}

const sum = addNumbers(5, 3);

console.log(sum); // 8


// 8. Arrow Function with an Implicit Return

const multiply = (a, b) => a * b;

console.log(multiply(5, 4)); // 20

// When an arrow function contains a single expression,
// its result can be returned without writing return.
