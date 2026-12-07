
// Day 6 — Asynchronous JavaScript Practice


// Question 1 — Promise Resolve

const myPromise = new Promise((resolve, reject) => {
    resolve("Account created successfully!");
});

myPromise.then((result) => {
    console.log(result);
});


// Question 2 — Promise Reject

const failedPromise = new Promise((resolve, reject) => {
    reject("Account creation failed!");
});

failedPromise.catch((error) => {
    console.log(error);
});


// Question 3 — Promise Chaining

const chainPromise = new Promise((resolve, reject) => {
    resolve(25);
});

chainPromise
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


// Question 4 — Async / Await

function getUserData(){
    return new Promise((resolve) => {
        resolve("User data received!");
    });
}

async function displayUserData(){
    const result = await getUserData();
    console.log(result);
}

displayUserData();


// Question 5 — Fetch API + async / await + try / catch

async function getUsers(){
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if(!response.ok){
            throw new Error("Failed to fetch users!");
        }

        const result = await response.json();
        console.log(result);
    }
    catch(error){
        console.log(error);
    }
}

getUsers();


// Question 6 — JSON

const student = {
    name: "Ahmed",
    age: 23,
    city: "Jhang"
};

const jsonStudent = JSON.stringify(student);

console.log(jsonStudent);

const newStudent = JSON.parse(jsonStudent);

console.log(newStudent);
console.log(newStudent.name);
