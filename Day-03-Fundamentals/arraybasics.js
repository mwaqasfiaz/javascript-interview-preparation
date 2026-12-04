
// ==========================================
// DAY 03 - JAVASCRIPT ARRAYS
// ==========================================

// 1. Array Fundamentals

// An array is a data structure used to store
// multiple values in a single variable.

// Arrays are zero-indexed.
// The first element is at index 0.
// Arrays can contain different data types.
// The length property returns the number of elements.

const fruits = ["Mango", "Apple", "Banana", 1, 23, "Ball"];

console.log(fruits[0]);       // Mango
console.log(fruits[1]);       // Apple
console.log(fruits.length);   // 6
console.log(fruits[fruits.length - 1]); // Ball


// 2. Updating Array Elements

// const prevents reassignment of the variable,
// but does not prevent modifying array elements.

const animals = ["Lion", "Tiger", "Giraffe"];

animals[1] = "Leopard";

console.log(animals); // ["Lion", "Leopard", "Giraffe"]


// 3. Reference vs Value

// Primitive values are copied by value.

let a = 10;
let b = a;

b = 20;

console.log(a); // 10
console.log(b); // 20


// Arrays are reference types.
// Assigning one array variable to another
// copies the reference, not the array.

const arr1 = [10, 20, 30];
const arr2 = arr1;

arr2.push(40);

console.log(arr1); // [10, 20, 30, 40]
console.log(arr2); // [10, 20, 30, 40]


// 4. Shallow Copy

// Spread syntax creates a new outer array.

const original = [10, 20, 30];
const copy = [...original];

copy.push(40);

console.log(original); // [10, 20, 30]
console.log(copy);     // [10, 20, 30, 40]


// 5. Shallow Copy with Nested Objects

// The outer array is copied, but nested objects
// still share references.

const users = [{ name: "Ali" }];

const shallowCopy = [...users];

shallowCopy[0].name = "Ahmed";

console.log(users[0].name); // Ahmed


// 6. Deep Copy

// structuredClone() creates independent nested copies.

const originalUsers = [{ name: "Ali" }];

const deepCopy = structuredClone(originalUsers);

deepCopy[0].name = "Ahmed";

console.log(originalUsers[0].name); // Ali
console.log(deepCopy[0].name);     // Ahmed
