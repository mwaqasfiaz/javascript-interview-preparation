
// ==========================================
// DAY 03 - ARRAY METHODS
// ==========================================

// 1. push() - Adds element at the end
// Returns the new array length.

const numbers1 = [10, 20, 30];
numbers1.push(40);

console.log(numbers1); // [10, 20, 30, 40]


// 2. pop() - Removes the last element
// Returns the removed element.

const numbers2 = [10, 20, 30];
const removed = numbers2.pop();

console.log(removed);  // 30
console.log(numbers2); // [10, 20]


// 3. unshift() - Adds element at the beginning

const numbers3 = [20, 30];
numbers3.unshift(10);

console.log(numbers3); // [10, 20, 30]


// 4. shift() - Removes the first element

const numbers4 = [10, 20, 30];
const first = numbers4.shift();

console.log(first);    // 10
console.log(numbers4); // [20, 30]


// 5. slice() - Extracts elements into a new array
// Does not modify the original.
// End index is exclusive.

const fruits1 = ["Apple", "Banana", "Mango", "Orange"];
const sliced = fruits1.slice(1, 3);

console.log(sliced);  // ["Banana", "Mango"]
console.log(fruits1); // Original unchanged


// 6. splice() - Adds, removes, or replaces elements
// Modifies the original array.
// Second argument is deleteCount.

const fruits2 = ["Apple", "Banana", "Mango", "Orange"];
const spliced = fruits2.splice(1, 2);

console.log(spliced); // ["Banana", "Mango"]
console.log(fruits2); // ["Apple", "Orange"]


// 7. map() - Transforms elements into a new array

const numbers5 = [1, 2, 3, 4];
const doubled = numbers5.map(num => num * 2);

console.log(doubled);  // [2, 4, 6, 8]
console.log(numbers5); // Original unchanged


// 8. filter() - Selects elements based on a condition

const numbers6 = [1, 2, 3, 4, 5, 6];
const evenNumbers = numbers6.filter(num => num % 2 === 0);

console.log(evenNumbers); // [2, 4, 6]


// 9. forEach() - Executes a callback for each element
// Returns undefined; does not create a new array.

const numbers7 = [10, 20, 30];

numbers7.forEach(num => {
    console.log(num);
});


// 10. reduce() - Combines elements into one accumulated value

const numbers8 = [10, 20, 30, 40];

const total = numbers8.reduce((acc, currentValue) => {
    return acc + currentValue;
}, 0);

console.log(total); // 100


// Reduce can also create an object.

const students = [
    { name: "Ali", marks: 80 },
    { name: "Sara", marks: 90 },
    { name: "Ahmed", marks: 70 }
];

const totalMarks = students.reduce((acc, student) => {
    return acc + student.marks;
}, 0);

console.log(totalMarks); // 240
