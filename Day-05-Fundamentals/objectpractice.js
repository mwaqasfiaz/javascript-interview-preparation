
// DAY 05 — JAVASCRIPT OBJECTS
// PRACTICAL INTERVIEW QUESTIONS


// Question 1 — Generate User Information

const user = {
    name: "Muhammad Waqas",
    age: 23,
    city: "Islamabad"
};

function getInfoUser(userInput) {
    const output = `${userInput.name} is ${userInput.age} years old and lives in ${userInput.city}`;

    return output;
}

console.log(getInfoUser(user));


// Question 2 — Update an Object

const product = {
    name: "Laptop",
    price: 80000,
    inStock: false
};

function updateProduct(productInput) {
    const updatedObject = {
        ...productInput,
        price: 75000,
        inStock: true
    };

    return updatedObject;
}

console.log(updateProduct(product));


// Question 3 — Calculate Total Price

const cart = [
    { name: "Laptop", price: 80000 },
    { name: "Mouse", price: 2000 },
    { name: "Keyboard", price: 3000 }
];

function calculateTotal(input) {
    const total = input.reduce((value, item) => {
        return value + item.price;
    }, 0);

    return total;
}

console.log(calculateTotal(cart)); // 85000


// Question 4 — Filter and Transform Products

const products = [
    { name: "Laptop", price: 80000, inStock: true },
    { name: "Mouse", price: 2000, inStock: false },
    { name: "Keyboard", price: 3000, inStock: true },
    { name: "Monitor", price: 25000, inStock: true }
];

function getAvailableProducts(productsInput) {
    const result = productsInput
        .filter(productInput => productInput.inStock === true)
        .map(productInput => productInput.name);

    return result;
}

console.log(getAvailableProducts(products));

// Expected output:
// ["Laptop", "Keyboard", "Monitor"]
