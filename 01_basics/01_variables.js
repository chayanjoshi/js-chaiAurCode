const accountId = 144553; // This is the modern way of declaring constants, and it is recommended to use const for values that should not change. It has block scope and avoids issues related to hoisting.
let accountEmail = "chayan@google.com"; // This is the modern way of declaring variables, and it is recommended to use let or const in modern JavaScript. It has block scope and avoids issues related to hoisting.
var accountPassword = "12345"; // This is the old way of declaring variables, and it is not recommended to use var in modern JavaScript. It has function scope and can lead to unexpected behavior due to hoisting.
accountCity = "Jaipur"; // This will create a global variable if not declared with var, let, or const
// let accountCity = "Jaipur"; // This is the correct way to declare a variable, as this declares the variable in the current/local scope and avoids polluting the global scope.

/*accountId = 2; // This will throw an error because accountId is declared as a constant and cannot be reassigned. */
console.log(accountId); // This will log the value of accountId to the console, which is 144553.

