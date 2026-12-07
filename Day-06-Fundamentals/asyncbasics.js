
// Day 6 — Asynchronous JavaScript


// Synchronous vs Asynchronous

// Synchronous: Each statement waits for the previous statement to finish.

// Asynchronous: Some operations can start and allow JavaScript to continue
// without waiting for those operations to finish.

setTimeout(() => {
    console.log("Second");
}, 2000);

console.log("Third");


// Callbacks

// A callback is a function passed as an argument to another function.

function greet(name, callback){
    console.log("hello " + name);
    callback();
}

function sayBye(){
    console.log("Goodbye!");
}

greet("Ali", sayBye);


// Promise

// A Promise represents the eventual completion or failure of an asynchronous operation.

// Promise states: Pending, Fulfilled, Rejected.

const promise = new Promise((resolve, reject) => {
    resolve("Success");
});

promise.then((result) => {
    console.log(result);
});


// Promise Rejection

const failedPromise = new Promise((resolve, reject) => {
    reject("Something went wrong!");
});

failedPromise.catch((error) => {
    console.log(error);
});


// Promise Chaining

const thepromise = new Promise((resolve, reject) => {
    resolve(25);
});

thepromise
    .then((result) => {
        console.log(result);
        return result + 10;
    })
    .then((result) => {
        console.log(result);
        return result + 15;
    })
    .then((result) => {
        console.log(result);
    });


// Async / Await

// async makes a function always return a Promise.
// await waits for a Promise to settle and gives its fulfilled value.

async function greetUser(){
    return "Hello!";
}

greetUser().then((result) => {
    console.log(result);
});


// Example of await

function getData(){
    return new Promise((resolve) => {
        resolve("Data received!");
    });
}

async function displayData(){
    const result = await getData();
    console.log(result);
}

displayData();


// Try...Catch

try {
    throw new Error("Something went wrong!");
}
catch(error) {
    console.log(error.message);
}


// JSON

const user = {
    name: "Ahmed",
    age: 23
};

const jsonData = JSON.stringify(user);

console.log(jsonData);
console.log(typeof jsonData);

const result = JSON.parse(jsonData);

console.log(result);
console.log(result.name);
console.log(typeof result);
