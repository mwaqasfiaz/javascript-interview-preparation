
// ==================== CALLBACK FUNCTIONS ====================

// A callback is a function passed as an argument to another function.
// The receiving function can execute it when needed.


// 1. Basic Callback

function sayHello() {
    console.log("Hello!");
}

function processTask(callback) {
    callback();
}

processTask(sayHello);

// sayHello is passed as a function reference.
// processTask receives it through the callback parameter.


// 2. Passing Arguments to a Callback

function greetUser(name) {
    console.log("Hello " + name);
}

function processUser(callback) {
    callback("Waqas");
}

processUser(greetUser);

// Output: Hello Waqas

// The receiving function can also pass data to the callback.


// 3. Returning a Result Through a Callback

function calculate(a, b, callback) {
    const sum = a + b;
    callback(sum);
}

function displayResult(result) {
    console.log("Result: " + result);
}

calculate(10, 20, displayResult);

// Output: Result: 30


// 4. Callback with Arrow Functions

const calculateProduct = (a, b, callback) => {
    const product = a * b;
    callback(product);
};

const showResult = result => {
    console.log("Result: " + result);
};

calculateProduct(5, 4, showResult);

// Output: Result: 20


// 5. Practical Example: Notification

const sendNotification = (username, callback) => {
    console.log("Preparing notification...");
    callback(username);
};

const displayNotification = name => {
    console.log("Notification sent to " + name);
};

sendNotification("Waqas", displayNotification);

// Output:
// Preparing notification...
// Notification sent to Waqas


// 6. Important Points

// Passing greet is different from passing greet().
// greet passes the function reference.
// greet() executes the function immediately.

// Callbacks can be synchronous or asynchronous.
// It depends on when the receiving function executes them.

// Common examples:
// map(), filter(), forEach(), setTimeout(), addEventListener()
