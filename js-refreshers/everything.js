//Variables
let age = 28;
const name = "PJ";
var oldWay = true;

//Data Types
let str = "Hello";
let num = 42;
let bool = true;
let nothing = null;
let notDefined;
let arr = [1, 2, 3];
let obj = { key: "value" };

//Functions
function greet(name) {
  return `Hello, ${name}!`;
}

//Arrow Functions
const greet = (name) => `Hello, ${name}!`;

//Conditionals
if (age > 18) {
  console.log("Adult");
} else if (age > 12) {
  console.log("Teenager");
} else {
  console.log("Child");
}

//Ternary
let status = age > 18 ? "Adult" : "Minor";

//Loops
for (let i = 0; i < 5; i++) {
  console.log(i);
}

let fruits = ["apple", "banana"];
for (let fruit of fruits) {
  console.log(fruit);
}

fruits.forEach(fruit => console.log(fruit));

//Objects
let user = { name: "PJ", age: 28 };
console.log(user.name);
user.job = "Developer";

//Object Destructuring
//const { name, age } = user;

//Array
let nums = [1, 2, 3];
nums.push(4);
nums.map(n => n * 2); // [2, 4, 6, 8]
nums.filter(n => n > 2); // [3,4]

//Template Literals
let greeting = `Hello, my name is ${name} and I’m ${age} years old.`;

