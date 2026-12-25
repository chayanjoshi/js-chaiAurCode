//  Primitive Data types in JavaScript
// 7 types : String, Number, Boolearn, null, undefined, Symbol, BigInt

/* 
What are primitive data types in JavaScript? 

Primitive data types are the most basic data types in JavaScript that are not objects and have no methods. They include String, 
Number, Boolean, null, undefined, Symbol, and BigInt. These types are immutable, meaning their values cannot be changed once 
they are created. Understanding primitive data types is essential for working with variables and performing operations in 
JavaScript.

- number => 2, 3.14, -5, 0. 
  This data type represents numeric values and can be used for mathematical operations. JavaScript uses double-precision 
  floating-point format for representing numbers, which allows for a wide range of values but can also lead to precision 
  issues in certain calculations. It is important to be aware of these limitations when working with numbers in JavaScript to 
  avoid unexpected results. example: let age = 25; let price = 19.99; let negativeValue = -10;

- BigInt => 3456543576654356754n. 
  This data type represents integers that are larger than the maximum safe integer value (2^53 - 1) in JavaScript. BigInt allows 
  for the representation and manipulation of arbitrarily large integers without losing precision. It is created by appending 
  an "n" to the end of an integer literal or by using the BigInt() constructor. It is important to note that BigInt cannot be 
  used with certain operators and functions that expect Number types, so care must be taken when mixing these types in 
  calculations. example: const bigNumber = 1234567890123456789012345678901234567890n;

- string => "Hello, World!". 
  This data type represents a sequence of characters and is used to store text. Strings can be created using single quotes, 
  double quotes, or backticks (template literals). Template literals allow for multi-line strings and string interpolation 
  using the `${expression}` syntax. It is important to be aware of string immutability in JavaScript, meaning that once a string 
  is created, it cannot be changed. Instead, operations on strings create new string values.
  example: let greeting = "Hello"; greeting += " World!"; // Creates a new string "Hello World!" and assigns it to the variable 
  greeting.

- boolean => true/false. 
  This data type represents a logical value that can be either true or false. Booleans are often used in conditional statements 
  and control flow to determine the execution of code blocks based on certain conditions. In JavaScript, values such as 0, "", 
  null, undefined, and NaN are considered falsy, while all other values are considered truthy. It is important to understand the 
  concept of truthy and falsy values when working with booleans in JavaScript to avoid unexpected behavior in your code. 
  example: let isLoggedIn = true; 
  if (isLoggedIn) { console.log("User is logged in."); } else { console.log("User is not logged in."); }

- null => standalone value. Has been explicitly set to have no value.
  This data type represents the intentional absence of any object value. It is often used to indicate that a variable has 
  been explicitly set to have no value or that an object property does not exist. In JavaScript, null is a primitive value and 
  is distinct from undefined, which indicates that a variable has been declared but has not yet been assigned a value. It is 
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
  enumerable in for...in loops or Object.keys() calls. It is important to use symbols appropriately in your code to avoid naming 
  collisions and ensure that your object properties remain unique. 
  example: const uniqueId = Symbol("id"); const user = { [uniqueId]: 12345 }; console.log(user[uniqueId]); // Output: 12345  

*/

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);

// const bigNumber = 3456543576654356754n


// Non-Primitive Data types in JavaScript
// Array, Objects, Functions

/*
What are non-primitive data types in JavaScript?

Non-primitive data types, also known as reference types, are data types that can hold multiple values and are mutable. They 
include objects, arrays, and functions. Non-primitive data types are stored by reference, meaning that when you assign an 
object or array to a variable, you are storing a reference to the memory location where the data is held, rather than the 
actual value itself. This allows for more complex data structures and enables developers to create and manipulate collections 
of data in JavaScript.

- objects => { key: "value" }.
  This data type represents a collection of key-value pairs, where keys are strings (or symbols) and values can be of any data 
  type, including other objects. Objects are used to store and organize data in a structured way and can be created using 
  object literals, constructors, or classes. It is important to understand the concept of object references in JavaScript, as 
  objects are mutable and changes made to an object will affect all references to that object. 
  example: const person = { name: "Alice", age: 30 }; person.age = 31; console.log(person.age); // Output: 31

- arrays => [1, 2, 3].
  This data type represents an ordered collection of values, which can be of any data type, including other arrays or objects. 
  Arrays are used to store lists of data and provide various methods for manipulating and accessing their elements. It is 
  important to understand the concept of array references in JavaScript, as arrays are mutable and changes made to an array will affect all references to that 
  array. example: const numbers = [1, 2, 3]; numbers.push(4); console.log(numbers); // Output: [1, 2, 3, 4]

- functions => function myFunction() {}.
  This data type represents a block of code that can be executed when called. Functions can take parameters and return values, 
  allowing for reusable and modular code. It is important to understand the concept of function references in JavaScript, as 
  functions are first-class citizens and can be assigned to variables, passed as arguments to other functions, and returned 
  from functions. example: function greet(name) { return `Hello, ${name}!`; } console.log(greet("Alice")); // Output: Hello, 
  Alice!
*/

const heros = ["shaktiman", "naagraj", "doga"];
let myObj = {
    name: "Chayan",
    age: 22,
}

let array = [1, 2, 3, 4, 5];

const myFunction = function(){
    console.log("Hello world");
}

/* Types of functions in JavaScript:

1. Function Declarations: These are the most common type of functions in JavaScript, 
   defined using the `function` keyword followed by a name and a block of code. They can be 
   called before they are defined due to hoisting.
   Example:
   ```javascript
   function greet(name) {
       return `Hello, ${name}!`;
   }
   ```

2. Function Expressions: These functions are defined as part of an expression and can be 
   anonymous or named. They are not hoisted, so they cannot be called before they are 
   defined.
   Example:
   ```javascript
   const greet = function(name) {
       return `Hello, ${name}!`;
   };
   ```

3. Arrow Functions: Introduced in ES6, arrow functions provide a shorter syntax for writing 
   functions and do not have their own `this` context. They are often used for callbacks and 
   functional programming.
   Example:
   ```javascript
   const greet = (name) => `Hello, ${name}!`;
   ```

4. Generator Functions: These functions can pause their execution and resume later, allowing 
   for the generation of a sequence of values over time. They are defined using the 
   `function*` syntax.
   Example:
   ```javascript
   function* generateNumbers() {
       yield 1;
       yield 2;
       yield 3;
   }
   ```

5. Async Functions: Introduced in ES2017, async functions allow for asynchronous code to be 
   written in a more synchronous manner using the `async` keyword and `await` expressions.
   Example:
   ```javascript
   async function fetchData() {
       const response = await fetch('https://api.example.com/data');
       const data = await response.json();
       return data; 
   }
   ```

When to use which type of function depends on the specific use case, coding style, and 
requirements of the application. Function declarations are suitable for most scenarios, 
while arrow functions are often preferred for concise syntax and when working with 
callbacks. Generator and async functions are used for more advanced scenarios involving 
asynchronous operations or generating sequences of values.

Advanced level coded examples for each type of function can be found in the following resources:
1. Function Declarations: 
[MDN Web Docs - Function Declaration]
(https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/function)

2. Function Expressions: 
[MDN Web Docs - Function Expression]
(https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/function)

3. Arrow Functions: 
[MDN Web Docs - Arrow Functions]
(https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)

4. Generator Functions: 
[MDN Web Docs - Generator Functions]
(https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/function*)

5. Async Functions: 
[MDN Web Docs - Async Functions]
(https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)

*/

console.log(typeof heros);
console.log(typeof myObj);
console.log(typeof array);
console.log(typeof myFunction);
console.log(typeof anotherId);

/* 

Even though id and anotherId both have been assigned the same values, they are not 
equal because each Symbol is unique and immutable. 
How it works: When you create a Symbol using the Symbol() function, it generates a new and 
unique identifier each time it is called, regardless of the description provided. 
This means that even if two Symbols are created with the same description, they will still 
be distinct and not equal to each other. 
This uniqueness property of Symbols makes them useful for creating unique keys for object 
properties, ensuring that there are no naming collisions or unintended overwrites in your 
code.

*/

/*
In JavaScript, the `typeof` operator is used to determine the data type of a given value or
 variable. It returns a string representing the type of the operand. The possible return 
 values of the `typeof` operator include:

1. "undefined": Indicates that the variable has been declared but has not been assigned a 
    value.
2. "boolean": Represents a logical value that can be either true or false.
3. "number": Represents numeric values, including integers and floating-point numbers.
4. "bigint": Represents integers with arbitrary precision, introduced in ES2020.
5. "string": Represents a sequence of characters used to store text.
6. "symbol": Represents a unique and immutable value used as an identifier for object properties, introduced in ES6.
7. "object": Represents complex data structures, including objects, arrays, and null (which is considered an object).
8. "function": Represents a block of code that can be executed when called.
It is important to note that the `typeof` operator has some quirks, such as returning "object" for null values and not 
distinguishing between different types of objects (e.g., arrays and regular objects). Understanding the behavior of the 
`typeof` operator is essential for working with data types in JavaScript and performing type checks in your code.
*/

/*
Reference: 
1. MDN Web Docs - typeof operator: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof
2. ECMAScript Language Specification - 11.4.3 The typeof Operator:
   https://262.ecma-international.org/5.1/#sec-11.4.3
*/ 

/*
Statically typed languages vs Dynamically typed languages:

Statically typed languages are programming languages in which the data types of variables 
are explicitly declared and determined at compile-time. This means that the type of a 
variable is known and fixed before the program is executed. Examples of statically typed 
languages include Java, C++, and TypeScript. In these languages, type checking is performed 
during compilation, and any type mismatches or errors are caught before the code runs.

Dynamically typed languages, on the other hand, are programming languages in which the data 
types of variables are determined at runtime. This means that variables can hold values of 
different types at different times during program execution. Examples of dynamically typed 
languages include JavaScript, Python, and Ruby. In these languages, type checking is 
performed during execution, allowing for more flexibility but also potentially leading to 
runtime errors if type mismatches occur.

In summary, statically typed languages enforce type constraints at compile-time, while 
dynamically typed languages allow for more flexibility by determining types at runtime.
*/

// https://262.ecma-international.org/5.1/#sec-11.4.3