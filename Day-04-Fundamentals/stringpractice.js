
/*
DAY 04: JAVASCRIPT STRING INTERVIEW PRACTICE
*/


// Q1. Reverse a String

function reverseString(inputString) {
    let reverse = "";

    for (let i = inputString.length - 1; i >= 0; i--) {
        reverse += inputString[i];
    }

    return reverse;
}

console.log(reverseString("JavaScript"));
// tpircSavaJ


// Q2. Check Palindrome

function isPalindrome(inputString) {
    let reverse = "";

    for (let i = inputString.length - 1; i >= 0; i--) {
        reverse += inputString[i];
    }

    return reverse === inputString;
}

console.log(isPalindrome("madam")); // true
console.log(isPalindrome("hello")); // false


// Q3. Count Vowels

function countVowels(inputStr) {
    let count = 0;
    const lowerCaseStr = inputStr.toLowerCase();

    for (let i = 0; i < lowerCaseStr.length; i++) {
        if (
            lowerCaseStr[i] === "a" ||
            lowerCaseStr[i] === "e" ||
            lowerCaseStr[i] === "i" ||
            lowerCaseStr[i] === "o" ||
            lowerCaseStr[i] === "u"
        ) {
            count++;
        }
    }

    return count;
}

console.log(countVowels("JavaScript")); // 3
console.log(countVowels("Education"));  // 5


// Q4. Count Character Occurrences

function countCharacters(word, character) {
    let counter = 0;

    for (let i = 0; i < word.length; i++) {
        if (word[i] === character) {
            counter++;
        }
    }

    return counter;
}

console.log(countCharacters("JavaScript", "a"));   // 2
console.log(countCharacters("Mississippi", "s")); // 4


// Q5. Find the Longest Word

function longestWord(sequence) {
    const separated = sequence.split(" ");
    let longest = separated[0];

    for (let i = 1; i < separated.length; i++) {
        if (separated[i].length > longest.length) {
            longest = separated[i];
        }
    }

    return longest;
}

console.log(longestWord("I am a professional software engineer"));
// professional
