
/*
DAY 04: JAVASCRIPT STRINGS

A string is a sequence of characters used to represent text.
*/

// 1. Creating Strings

const firstName = "Muhammad";
const message = "Hello World";
const university = "GCUF";

// JavaScript supports three ways to create strings:
// Double quotes: " "
// Single quotes: ' '
// Backticks: ` `


// 2. Length and Indexing

console.log(firstName.length); // 8
console.log(message.length);   // 11
console.log(university[0]);    // G

// length counts characters, not indexes.
// Indexing starts from 0.
// Last character index = length - 1.

const language = "JavaScript";

console.log(language.length);                  // 10
console.log(language[0]);                       // J
console.log(language[4]);                       // S
console.log(language[language.length - 1]);    // t


// 3. Strings Are Immutable

// Strings cannot be modified character by character.

let userName = "Ali";

// userName[0] = "V"; // Does not modify the string.

userName = "Vli"; // Reassigning a new string is allowed.

console.log(userName); // Vli


// 4. Properties vs Methods

// Property: provides information about a value.
// Method: performs an operation and is called using ().

const text = "JavaScript";

console.log(text.length);        // Property
console.log(text.toUpperCase()); // Method


// 5. toUpperCase() and toLowerCase()

const username = "WaqasFiaz";

console.log(username.toUpperCase());    // WAQASFIAZ
console.log(username.toLowerCase());    // waqasfiaz
console.log(username[0].toLowerCase()); // w

// These methods return new strings.
// The original string remains unchanged.

console.log(username); // WaqasFiaz


// 6. trim()

// Removes whitespace from the beginning and end.
// Does not remove spaces between words.

const email = "   waqas@gmail.com   ";

console.log(email.trim());        // waqas@gmail.com
console.log(email.trim().length); // 15
console.log(email.length);        // 21


// 7. includes()

// Checks whether a string contains specific text.
// Returns true or false.
// It is case-sensitive.

const emailAddress = "waqas@gmail.com";

console.log(emailAddress.includes("@"));       // true
console.log(emailAddress.includes("gmail"));   // true
console.log(emailAddress.includes("yahoo"));   // false


// 8. indexOf()

// Returns the index of the first occurrence.
// Returns -1 when the text is not found.
// It is case-sensitive.

const greeting = "Hello World";

console.log(greeting.indexOf("o"));     // 4
console.log(greeting.indexOf("World")); // 6
console.log(greeting.indexOf("world")); // -1


// 9. slice()

// Extracts part of a string.
// The ending index is excluded.
// Negative indexes count from the end.

const script = "JavaScript";

console.log(script.slice(0, 4)); // Java
console.log(script.slice(4, 7)); // Scr
console.log(script.slice(-3));   // ipt
console.log(script.slice(2));    // vaScript


// 10. replace() and replaceAll()

// replace() replaces the first matching occurrence.
// replaceAll() replaces all matching occurrences.

const messageText = "I love JavaScript. JavaScript is powerful.";

console.log(messageText.replace("JavaScript", "React"));
// I love React. JavaScript is powerful.

console.log(messageText.replaceAll("JavaScript", "React"));
// I love React. React is powerful.

// Case-insensitive replacement using regular expressions:
// i = case-insensitive
// g = global (all matches)

console.log(messageText.replace(/javascript/gi, "React"));
// I love React. React is powerful.


// 11. split() and join()

// split(): String -> Array
// join(): Array -> String

const sentence = "I love JavaScript";

const words = sentence.split(" ");

console.log(words);
// ["I", "love", "JavaScript"]

const result = words.join("-");

console.log(result);
// I-love-JavaScript


// 12. Template Literals

// Use backticks instead of quotes.
// ${} inserts variables and expressions.
// Supports multiline strings.

const personName = "Waqas";
const age = 20;

console.log(`My name is ${personName} and I am ${age} years old.`);

const price = 1000;
const quantity = 3;

console.log(`Total: ${price * quantity}`);
// Total: 3000
