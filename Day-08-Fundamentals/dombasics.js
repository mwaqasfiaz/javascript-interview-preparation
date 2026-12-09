
// ==========================================
// DAY 08 - DOM & BROWSER EVENTS
// ==========================================


// 1. DOM (Document Object Model)

// DOM represents an HTML document as a tree of objects.
// JavaScript uses it to access, modify, add, and delete HTML elements.

// Example HTML:
// <h1 id="heading">Heading</h1>

// const heading = document.getElementById("heading");
// heading.textContent = "Hello, World!";


// ==========================================
// 2. DOM SELECTION METHODS
// ==========================================

// Select elements using different methods.

document.getElementById("title");
document.getElementsByClassName("heading");
document.getElementsByTagName("p");
document.querySelector(".heading");
document.querySelectorAll("p");

// querySelector() returns the first matching element.
// querySelectorAll() returns a NodeList of all matching elements.


// ==========================================
// 3. CHANGING HTML ELEMENTS
// ==========================================

// textContent => Gets or changes text.
// innerHTML   => Gets or changes HTML content.
// innerText   => Gets or changes rendered text.

// const heading = document.querySelector("h1");

// heading.textContent = "Hello World!";
// heading.innerHTML = "<span>Hello World!</span>";

// textContent treats HTML tags as text.
// innerHTML interprets HTML markup.


// ==========================================
// 4. CREATING AND ADDING ELEMENTS
// ==========================================

// const newElement = document.createElement("p");
// newElement.textContent = "Hello World!";
// document.body.appendChild(newElement);

// createElement() creates an element.
// appendChild() adds it as the last child of a parent.


// ==========================================
// 5. REMOVING ELEMENTS
// ==========================================

// const element = document.querySelector(".box");
// element.remove();

// remove() removes the selected element from the DOM.


// ==========================================
// 6. EVENTS AND EVENT LISTENERS
// ==========================================

// Events are actions that happen in the browser.
// Examples: click, input, submit, mouse movement.

// const button = document.getElementById("btn");

// button.addEventListener("click", function() {
//     console.log("Button Clicked");
// });

// addEventListener() listens for an event and executes a callback.


// ==========================================
// 7. EVENT OBJECT
// ==========================================

// JavaScript automatically passes an event object to the callback.

// const button = document.querySelector("#btn");

// button.addEventListener("click", function(event) {
//     console.log(event);
// });

// event.target => Element that triggered the event.
// event.type   => Type of event, e.g. "click".
// event.preventDefault() => Prevents default browser behavior.


// ==========================================
// 8. EVENT BUBBLING
// ==========================================

// Event bubbling means an event propagates upward
// from the target element through its parent elements.

// HTML:
// <div id="parent">
//     <button id="child">Click Me</button>
// </div>

// document.querySelector("#parent").addEventListener("click", () => {
//     console.log("Parent clicked");
// });

// document.querySelector("#child").addEventListener("click", () => {
//     console.log("Child clicked");
// });

// Output:
// Child clicked
// Parent clicked

// stopPropagation() stops the event from bubbling further.


// ==========================================
// 9. PREVENTING DEFAULT BEHAVIOR
// ==========================================

// preventDefault() prevents the browser's default action.

// const form = document.querySelector("#myForm");

// form.addEventListener("submit", function(event) {
//     event.preventDefault();
//     console.log("Form submitted without page reload!");
// });


// ==========================================
// 10. IMPORTANT FORM EVENTS
// ==========================================

// submit => When a form is submitted.
// input  => Whenever the input value changes.
// change => When a value is changed and committed.
// focus  => When an element becomes active.
// blur   => When an element loses focus.

// const input = document.querySelector("#username");

// input.addEventListener("input", function(event) {
//     console.log(event.target.value);
// });


// ==========================================
// 11. PRACTICAL INTERVIEW QUESTIONS
// ==========================================


// Question 1: Change Heading on Button Click

// HTML:
// <h1 id="title">Welcome</h1>
// <button id="btn">Change Title</button>

// const heading = document.getElementById("title");
// const button = document.getElementById("btn");

// button.addEventListener("click", () => {
//     heading.textContent = "Hello, JavaScript!";
// });


// Question 2: Dynamic DOM Creation

// HTML:
// <ul id="list"></ul>
// <button id="addBtn">Add Item</button>

const list = document.getElementById("list");
const button = document.getElementById("addBtn");

button.addEventListener("click", () => {
    const newElement = document.createElement("li");
    list.appendChild(newElement);
});

// Add text using:
// newElement.textContent = "New Item";
