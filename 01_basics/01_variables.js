const accountId = 144553; 
// This is the modern way of declaring constants, and it is recommended to use const for values that should not change. It has block scope and avoids issues related to hoisting.
let accountEmail = "chayan@google.com"; 
// This is the modern way of declaring variables, and it is recommended to use let or const in modern JavaScript. It has block scope and avoids issues related to hoisting.
var accountPassword = "12345"; 
// This is the old way of declaring variables, and it is not recommended to use var in modern JavaScript. It has function scope and can lead to unexpected behavior due to hoisting.
accountCity = "Jaipur"; 
// This will create a global variable if not declared with var, let, or const
// let accountCity = "Jaipur"; // This is the correct way to declare a variable, as this declares the variable in the current/local scope and avoids polluting the global scope.
let accountState;

/*accountId = 2; // This will throw an error because accountId is declared as a constant and cannot be reassigned. */
console.log(accountId); 
// This will log the value of accountId to the console, which is 144553.

accountEmail = "cj@google.com"; 
// This will reassign the value of accountEmail to "
console.log(accountEmail); 
// This will log the updated value of accountEmail to the console, which is "cj@google.com"

accountPasswod = "21212121"; 
// This will reassign the value of accountPassword to "21212121"
console.log(accountPassword); 
// This will log the updated value of accountPassword to the console, which is "21212121"

accountCity = "Delhi"; 
// This will reassign the value of accountCity to "Delhi"
console.log(accountCity); 
// This will log the updated value of accountCity to the console, which is "Delhi"

console.table([accountId, accountEmail, accountPassword, accountCity, accountState]);

// Block Space Example
{
  let accountEmail = "block@google.com";
  console.log(accountEmail); // This will log the value of accountEmail to the console, which is "block@google.com"
}

/*
What is block space?
Block scope is a feature in JavaScript that allows variables to be scoped to the block in which they are defined. A block is defined by curly braces `{}`. Variables declared with `let` and `const` are block-scoped, meaning they are only accessible within the block they are defined in. This helps prevent variable name collisions and keeps variables contained within their intended context.

In the example above, the variable `accountEmail` declared inside the block is different from the `accountEmail` declared outside the block. The inner `accountEmail` is only accessible within that block, while the outer `accountEmail` remains unchanged outside of it.
*/

// Hoisting Example
console.log(hoistedVariable); // This will log 'undefined' because the variable is hoisted but not initialized yet.
var hoistedVariable = "I am hoisted!"; // This variable is hoisted to the top of its scope, but its value is not assigned until this line is executed.
console.log(hoistedVariable); // This will log "I am hoisted!" because the variable has now been initialized.

/*
What is hoisting?
Hoisting is a JavaScript mechanism where variables and function declarations are moved to the top of their containing scope during the compilation phase. This means that you can reference variables and functions before they are actually declared in the code. However, only the declarations are hoisted, not the initializations.
and variables declared with `var` are hoisted and initialized with `undefined`, while variables declared with `let` and `const` are hoisted but not initialized, leading to a "temporal dead zone" where accessing them before declaration results in a ReferenceError.
*/
