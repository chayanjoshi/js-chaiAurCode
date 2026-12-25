"use strict"; // This directive is used to enable strict mode in JavaScript, which helps catch common coding mistakes and "unsafe" actions such as defining global variables unintentionally. It can be applied to the entire script or individual functions. This is also used to avoid issues related to hoisting and variable declarations, as it enforces stricter parsing and error handling in your JavaScript code. It handles errors more strictly, making it easier to write secure and optimized code. It is recommended to use strict mode in modern JavaScript development for old versions of the language to ensure compatibility and maintainability.

// alert("Welcome to the world of JavaScript!"); // This will display an alert dialog box with the message "Welcome to the world of JavaScript!" when the code is executed in a web browser environment. It is a simple way to provide feedback or information to users, but it can be intrusive and is generally not recommended for modern web development. Instead, consider using console.log() for debugging or creating custom UI elements for user notifications.
// To use alert in backend environments like Node.js, you can use libraries like 'node-notifier' or 'inquirer' to create similar notification functionality.

console.log(3 +3) /* code readability should be high. JS removes the whitespace automatically. It is recommended to use 
   consistent formatting and indentation in your code to improve readability and maintainability. Additionally, consider 
   using tools like Prettier or ESLint to enforce coding standards and automatically format your code according to best 
   practices. */

console.log("Hitesh")


let name = "hitesh"
let age = 18
let isLoggedIn = false
let state;

/*
- number => Range is - 1 to -(2^53 - 1). 
  Range of numbers, including integers and floating-point values. JavaScript uses the IEEE 754 standard for representing numbers,
  which can lead to precision issues with very large or very small values. It is important to be aware of these limitations when 
  performing mathematical operations in JavaScript. 2 raised to the power of 53 is the maximum safe integer in JavaScript, 
  which is 9007199254740991. Beyond this value, precision may be lost, and calculations may yield unexpected results. 
  To handle large integers, consider using the BigInt type introduced in ECMAScript 2020.

- bigint => Range is - (2^63 - 1) to (2^63 - 1).
  A numeric data type that can represent integers with arbitrary precision. It is useful for working with very large 
  integers that exceed the safe integer limit of the Number type. BigInt values are created by appending 'n' to the end of an 
  integer literal or by using the BigInt() constructor. For example, 1234567890123456789012345678901234567890n is a BigInt 
  value. Note that BigInt cannot be used with certain operators and functions that expect Number types, so care must be taken 
  when mixing these types in calculations.

- string => "". 
  This data type represents a sequence of characters and is used to store text. Strings can be created using single quotes, 
  double quotes, or backticks (template literals). Template literals allow for multi-line strings and string interpolation using 
  the `${expression}` syntax. It is important to be aware of string immutability in JavaScript, meaning that once a string is 
  created, it cannot be changed. Instead, operations on strings create new string values. example: let greeting = "Hello"; 
  greeting += " World!"; // Creates a new string "Hello World!" and assigns it to the variable greeting.

- boolean => true/false. 
  This data type represents a logical value that can be either true or false. Booleans are often used in conditional statements 
  and control flow to determine the execution of code blocks based on certain conditions. In JavaScript, values such as 0, "", 
  null, undefined, and NaN are considered falsy, while all other values are considered truthy. It is important to understand the 
  concept of truthy and falsy values when working with booleans in JavaScript to avoid unexpected behavior in your code. 
  example: let isLoggedIn = true; if (isLoggedIn) { console.log("User is logged in."); } else { console.log("User is not logged 
  in."); }

- null => standalone value. Has been explicitly set to have no value.
  This data type represents the intentional absence of any object value. It is often used to indicate that a variable has been 
  explicitly set to have no value or that an object property does not exist. In JavaScript, null is a primitive value and is 
  distinct from undefined, which indicates that a variable has been declared but has not yet been assigned a value. It is 
  important to handle null values appropriately in your code to avoid runtime errors and unexpected behavior. 
  example: let user = null; if (user === null) { console.log("No user data available."); }

- undefined => Has been declared but not assigned a value.
  This data type represents a variable that has been declared but has not yet been assigned a value. It is also the default 
  return value of functions that do not explicitly return a value. In JavaScript, undefined is a primitive value and is distinct 
  from null, which represents the intentional absence of any object value. It is important to handle undefined values 
  appropriately in your code to avoid runtime errors and unexpected behavior. 
  example: let user; console.log(user); // Output: undefined

- symbol => unique. Has been introduced in ES6.
  This data type represents a unique and immutable value that can be used as an identifier for object properties. Symbols are 
  created using the Symbol() function and can be used to create private or hidden properties in objects, as they are not 
  enumerable in for...in loops or Object.keys() calls. It is important to use symbols appropriately in your code to avoid 
  naming collisions and ensure that your object properties remain unique. 
  example: const uniqueId = Symbol("id"); const user = { [uniqueId]: 12345 }; console.log(user[uniqueId]); // Output: 12345


- object. Has been introduced in ES6.
  This data type represents a collection of key-value pairs, where keys are strings (or symbols) and values can be of any data 
  type, including other objects. Objects are used to store and organize data in a structured way and can be created using 
  object literals, constructors, or classes. It is important to understand the concept of object references in JavaScript, as 
  objects are mutable and changes made to an object will affect all references to that object. 
  example: const person = { name: "Alice", age: 30 }; person.age = 31; console.log(person.age); // Output: 31
*/

console.log(typeof undefined); // undefined
console.log(typeof 0); // number
console.log(typeof 10n); // bigint
console.log(typeof true); // boolean
console.log(typeof "foo"); // string
console.log(typeof Symbol("id")); // symbol
console.log(typeof Math); // object
console.log(typeof null); // object
console.log(typeof alert); // function
console.log(typeof null); // object

