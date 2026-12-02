
// ==================== var, let and const ====================

// var, let and const are keywords used to declare variables.

// var can be reassigned and redeclared. It is function-scoped.
// let can be reassigned but cannot be redeclared in the same scope.
// const cannot be reassigned or redeclared in the same scope.

// let and const are block-scoped.

// ==================== Reassignment ====================

// Reassignment means changing the value of an existing variable.

let age = 20;
age = 21;

console.log(age); // 21

// ==================== Redeclaration ====================

// Redeclaration means declaring the same variable again
// in the same scope.

// Allowed with var:

var name = "Ali";
var name = "Waqas";

console.log(name); // Waqas

// Not allowed with let or const in the same scope:

// let city = "Jhang";
// let city = "Lahore"; // SyntaxError

// ==================== Scope Difference ====================

// A block is code enclosed inside curly braces { }.

if (true) {
    var a = 10;
    let b = 20;
    const c = 30;

    console.log(b); // 20
    console.log(c); // 30
}

console.log(a); // 10

// console.log(b); // ReferenceError
// console.log(c); // ReferenceError

// var is function-scoped, while let and const are block-scoped.

// ==================== const with Objects ====================

const student = {
    name: "Muhammad Waqas"
};

student.name = "Hassan Shah"; // Allowed

console.log(student.name);

// student = {}; // TypeError

// const prevents reassignment of the variable,
// not modification of the object's properties.

// ==================== Scope in JavaScript ====================

// Scope determines where a variable can be accessed.

// The main types covered here are:
// 1. Global Scope
// 2. Function Scope
// 3. Block Scope
// 4. Lexical Scope

// ==================== Global Scope ====================

let globalName = "Waqas";

function greet() {
    console.log(globalName);
}

greet();
console.log(globalName);

// Both can access globalName because it was declared globally.

// ==================== Function Scope ====================

// A variable declared inside a function can only be accessed
// within that function.

function test() {
    let userAge = 20;
    console.log(userAge);
}

test();

// console.log(userAge); // ReferenceError

// var, let and const are all function-scoped
// when declared inside a function.

// ==================== Block Scope ====================

// Block scope refers to code enclosed inside { }.

if (true) {
    let city = "Jhang";
    const country = "Pakistan";
    var blockAge = 20;
}

// console.log(city);    // ReferenceError
// console.log(country); // ReferenceError

console.log(blockAge); // 20

// let and const respect block scope.
// var does not respect block scope.

// ==================== Lexical Scope ====================

// An inner function can access variables
// from its outer function.

function outer() {
    let name = "Muhammad";

    function inner() {
        console.log(name);
    }

    inner();
}

outer();

// The inner function can access name because
// it is declared inside the outer function's scope.

// ==================== Nested Functions ====================

function castle() {
    return function queen() {
        let princess = "Aurora";
        console.log(princess);
    };
}

let result = castle();

result();
result();

// ==================== Scope Access ====================

// An outer function cannot access variables
// declared inside its inner function.

function outerFunction() {
    function innerFunction() {
        let secret = "JavaScript";
    }

    innerFunction();

    // console.log(secret); // ReferenceError
}

outerFunction();
