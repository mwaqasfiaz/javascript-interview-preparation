
// ==========================================
// DAY 03 - ARRAY PRACTICE
// ==========================================


// 1. Separate Numbers and Single Characters

function sortArray(inputArr) {
    const numArr = [];
    const charArr = [];

    inputArr.forEach((item) => {
        if (typeof item === "number") {
            numArr.push(item);
        } else if (typeof item === "string" && item.length === 1) {
            charArr.push(item);
        }
    });

    return { numArr, charArr };
}

const result1 = sortArray([10, "A", 20, "B", "Hello", 30]);

console.log(result1);
// { numArr: [10, 20, 30], charArr: ["A", "B"] }


// 2. Filter and Transform

const numbers = [10, 20, 30, 40, 50];

const result2 = numbers
    .filter(num => num >= 30)
    .map(num => num / 10);

console.log(result2); // [3, 4, 5]
console.log(numbers); // Original unchanged


// 3. Calculate the Sum of Even Numbers

const values = [1, 2, 3, 4, 5, 6];

const evenTotal = values
    .filter(num => num % 2 === 0)
    .reduce((acc, num) => acc + num, 0);

console.log(evenTotal); // 12


// 4. Extract Product Names

const products = [
    { name: "Laptop", price: 80000 },
    { name: "Mouse", price: 2000 },
    { name: "Keyboard", price: 5000 },
    { name: "Monitor", price: 30000 }
];

const expensiveProducts = products
    .filter(product => product.price >= 5000)
    .map(product => product.name);

console.log(expensiveProducts);
// ["Laptop", "Keyboard", "Monitor"]


// 5. Calculate Total Price

const cart = [
    { name: "Laptop", price: 80000 },
    { name: "Mouse", price: 2000 },
    { name: "Keyboard", price: 5000 }
];

const totalPrice = cart.reduce((acc, product) => {
    return acc + product.price;
}, 0);

console.log(totalPrice); // 87000


// 6. Find the Largest Number

const scores = [25, 80, 45, 95, 60];

const largest = scores.reduce((max, current) => {
    return current > max ? current : max;
}, scores[0]);

console.log(largest); // 95
