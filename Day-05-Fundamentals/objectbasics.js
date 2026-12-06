
// DAY 05 — JAVASCRIPT OBJECTS

// 1. What is an Object?
// An object is a data structure that stores information in key-value pairs.

// Example: A user account

const userAccount = {
    name: "Waqas",
    email: "waqasfiaz@",
    age: 21,
    isLoggedIn: true
};

// Keys = name, email, age, isLoggedIn
// Values = Waqas, waqasfiaz@, 21, true


// 2. Accessing Object Properties

// Dot notation
console.log(userAccount.age);
console.log(userAccount.name);

// Bracket notation
console.log(userAccount["name"]);


// 3. Adding and Updating Properties

const user = {
    name: "Waqas",
    age: 20
};

// Update existing property
user.age = 21;
user.name = "Vicky";

// Add new properties
user.email = "waqas@gmail.com";
user.class = "3rd Semester";

console.log(user);

// Objects are mutable.
// const prevents reassignment of the variable,
// but allows modification of object properties.

// user = {}; // TypeError


// 4. Updating and Adding Object Properties

const product = {
    name: "Laptop",
    price: 80000
};

product.price = 75000;
product.inStock = true;

console.log(product.name);    // Laptop
console.log(product.price);   // 75000
console.log(product.inStock); // true


// 5. Deleting Properties

const userToUpdate = {
    name: "Waqas",
    age: 20,
    email: "waqas@gmail.com"
};

delete userToUpdate.age;

console.log(userToUpdate);
console.log(userToUpdate.age); // undefined


// 6. Nested Objects

const student = {
    name: "Waqas",
    age: 20,
    address: {
        city: "Jhang",
        country: "Pakistan"
    }
};

console.log(student.name);
console.log(student.address.city);
console.log(student.address.country);


// 7. Object.keys(), Object.values(), Object.entries()

const userDetails = {
    name: "Waqas",
    age: 20,
    city: "Jhang"
};

console.log(Object.keys(userDetails));
console.log(Object.values(userDetails));
console.log(Object.entries(userDetails));

// Object.keys()   = Array of keys
// Object.values() = Array of values
// Object.entries() = Array of key-value pairs


// 8. Object Destructuring

const { name, age, city } = userDetails;

console.log(name);
console.log(age);
console.log(city);


// 9. Object Methods and this

const person = {
    name: "Waqas",
    age: 20,

    introduce: function () {
        console.log(`My name is ${this.name}`);
    }
};

person.introduce();


// 10. Spread Operator with Objects

const originalUser = {
    name: "Waqas",
    age: 20
};

const updatedUser = {
    ...originalUser,
    city: "Jhang",
    country: "Pakistan"
};

console.log(originalUser);
console.log(updatedUser);

// Spread creates a shallow copy.
// Updating the new object doesn't change the original's top-level properties.


// 11. Destructuring with Default Values

const userWithDefault = {
    name: "Waqas"
};

const { name: userName, age: userAge = 18 } = userWithDefault;

console.log(userName);
console.log(userAge); // 18

// Default values apply when a property is undefined or missing.


// 12. Optional Chaining (?.)

const country = {
    name: "Pakistan"
};

console.log(country.location?.city); // undefined

const countryWithLocation = {
    name: "Pakistan",
    location: {
        city: "Jhang"
    }
};

console.log(countryWithLocation.location?.city); // Jhang


// 13. Nullish Coalescing (??)

console.log(null ?? "Default");      // Default
console.log(undefined ?? "Default"); // Default
console.log(0 ?? 10);                // 0
console.log(false ?? true);          // false

// ?? uses the fallback only for null or undefined.


// 14. Iterating Over Objects

const userToLoop = {
    name: "Ali",
    age: 21,
    city: "Jhang"
};

// Object.entries() with for...of
for (const [key, value] of Object.entries(userToLoop)) {
    console.log(key, value);
}

// for...in
for (const key in userToLoop) {
    console.log(key, userToLoop[key]);
}

// for...in = keys
// Object.keys() = array of keys
// Object.values() = array of values
// Object.entries() = key-value pairs
