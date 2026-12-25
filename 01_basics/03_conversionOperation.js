let score = "hitesh"

//console.log(typeof score);
//console.log(typeof(score));

let valueInNumber = Number(score); /* Here we are converting the string value of score to a number using the Number() function. 
If the string cannot be converted to a valid number, it will return NaN (Not-a-Number). In this case, since "hitesh" is not a 
numeric string, valueInNumber will be NaN. */
// console.log(typeof valueInNumber);
// console.log(valueInNumber);


// "33" => 33
// "33abc" => NaN
//  true => 1; false => 0

let isLoggedIn = "Chayan" /* Here we are declaring a variable isLoggedIn and assigning it a string value "Chayan". This 
variable can be used to represent the login status of a user in an application. In JavaScript, any non-empty string is 
considered truthy, meaning it will evaluate to true in a boolean context. This can be useful for checking if a user is logged 
in or not based on the presence of a username or identifier. */

let booleanIsLoggedIn = Boolean(isLoggedIn); /* Here we are converting the string value of isLoggedIn to a boolean using the 
Boolean() function. In JavaScript, any non-empty string is considered truthy, so booleanIsLoggedIn will be true. If the string 
were empty (""), it would be considered falsy, and booleanIsLoggedIn would be false. This conversion is useful when you want 
to evaluate the truthiness of a value in conditional statements or logical operations. */
// console.log(typeof booleanIsLoggedIn);
// console.log(booleanIsLoggedIn);
//  console.log(booleanIsLoggedIn);

// 1 => true; 0 => false
// "" => false
// "hitesh" => true

let someNumber = 33

let stringNumber = String(someNumber); /* Here we are converting the number value of someNumber to a string using the String() 
function. The resulting string will be "33". It is done to demonstrate how to convert a number to a string in JavaScript. 
This can be useful when you need to concatenate numbers with strings or when you want to display numeric values as text in 
your application. */
console.log(stringNumber);
console.log(typeof stringNumber);

// *********************** Operations ***********************

let value = 3
let negValue = -value
console.log(negValue); /* Here we are using the unary negation operator (-) to negate the value of the variable value. 
The expression -value evaluates to -3, which is the negative equivalent of the original value. This demonstrates how to use 
the unary negation operator in JavaScript to change the sign of a numeric value. */

console.log(2+2); /* Here we are performing a simple arithmetic operation of addition. The expression 2 + 2 evaluates to 4, 
which is the sum of the two numbers. This demonstrates the basic usage of the addition operator (+) in JavaScript for 
combining numeric values. */

console.log(2-2); /* Here we are performing a simple arithmetic operation of subtraction. The expression 2 - 2 evaluates to 0,
 which is the result of subtracting the second number from the first. This demonstrates the basic usage of the subtraction 
 operator (-) in JavaScript for calculating the difference between numeric values. */

console.log(2*2);/* Here we are performing a simple arithmetic operation of multiplication. The expression 2 * 2 evaluates 
to 4, which is the product of the two numbers. This demonstrates the basic usage of the multiplication operator (*) in 
JavaScript for calculating the product of numeric values. */

console.log(2/2); /* Here we are performing a simple arithmetic operation of division. The expression 2 / 2 evaluates to 1, 
which is the result of dividing the first number by the second. This demonstrates the basic usage of the division operator (/) 
in JavaScript for calculating the quotient of numeric values. */

console.log(2%2); /* Here we are performing a simple arithmetic operation of modulus. The expression 2 % 2 evaluates to 0, 
which is the remainder when the first number is divided by the second. This demonstrates the basic usage of the modulus 
operator (%) in JavaScript for calculating the remainder of numeric values. */

console.log(2**3); /* Here we are performing a simple arithmetic operation of exponentiation. The expression 2 ** 3 evaluates to 
8, which is the result of raising the first number (2) to the power of the second number (3). This demonstrates the basic 
usage of the exponentiation operator (**) in JavaScript for calculating powers of numeric values. */

console.log(2/3); /* Here we are performing a simple arithmetic operation of division. The expression 2 / 3 evaluates to 
approximately 0.6667, which is the result of dividing the first number by the second. This demonstrates the basic usage of the 
division operator (/) in JavaScript for calculating the quotient of numeric values. */

console.log(2%3); /* Here we are performing a simple arithmetic operation of modulus. The expression 2 % 3 evaluates to 2, 
which is the remainder when the first number is divided by the second. This demonstrates the basic usage of the modulus 
operator (%) in JavaScript for calculating the remainder of numeric values. */

let str1 = "hello"
let str2 = "Chayan"

let str3 = str1 + " " + str2 /* Here we are performing string concatenation using the + operator. The expression 
str1 + " " + str2 combines the two string values str1 and str2 with a space in between, resulting in the string "hello Chayan". 
This demonstrates how to concatenate strings in JavaScript to create a new string value. This is generally used to combine 
multiple strings into a single string. */
console.log(str3);

console.log("1" + 2); /* Here we are performing string concatenation with a number. The expression "1" + 2 converts the number 
2 to a string and concatenates it with the string "1", resulting in the string "12". This demonstrates how JavaScript handles 
type coercion when using the + operator with a string and a number. The number is implicitly converted to a string, 
and the two strings are combined. */

console.log(1 + "2"); /* Here we are performing string concatenation with a number. The expression 1 + "2" converts the number 
1 to a string and concatenates it with the string "2", resulting in the string "12". This demonstrates how JavaScript handles 
type coercion when using the + operator with a number and a string. The number is implicitly converted to a string, and the two 
strings are combined. */

console.log("1" + 2 + 2); /* Here we are performing string concatenation with multiple numbers. The expression "1" + 2 + 2 first 
converts the number 2 to a string and concatenates it with the string "1", resulting in the string "12". Then, the second number 
2 is also converted to a string and concatenated, resulting in the final string "122". This demonstrates how JavaScript handles 
type coercion when using the + operator with strings and numbers, where the numbers are implicitly converted to strings and 
combined. */

console.log(1 + 2 + "2"); /* Here we are performing addition and string concatenation with multiple numbers. 
The expression 1 + 2 + "2" first evaluates the addition of 1 and 2, resulting in the number 3. Then, the number 3 is converted 
to a string and concatenated with the string "2", resulting in the final string "32". This demonstrates how JavaScript handles 
type coercion when using the + operator with numbers and strings, where the numbers are added together first before being 
converted to a string for concatenation. */

/* 

What theory can be formed from all these examples?

The theory that can be formed from these examples is that JavaScript performs type coercion when using the + operator, 
which can lead to different results depending on the order of operations and the types of the operands involved.
1. When both operands are numbers, the + operator performs addition.
2. When one operand is a string and the other is a number, the number is coerced into a string, and the + operator performs 
string concatenation.
3. The order of operations matters: if a string appears first in an expression, subsequent numbers will be coerced into strings 
and concatenated. If numbers appear first, they will be added together before any string concatenation occurs.

This behavior highlights the importance of understanding type coercion in JavaScript to avoid unexpected results when performing 
operations with mixed data types. It is recommended to be explicit about data types and conversions to ensure clarity and 
predictability in code execution. 

*/

console.log( (3 + 4) * 5 % 3); /* Here we are performing a complex arithmetic operation that combines addition, multiplication, 
and modulus. The expression (3 + 4) * 5 % 3 first evaluates the addition inside the parentheses, resulting in 7. Then, it 
multiplies 7 by 5, resulting in 35. Finally, it calculates the modulus of 35 divided by 3, which gives a remainder of 2. 
This demonstrates how JavaScript follows the order of operations (PEMDAS/BODMAS) when evaluating expressions with multiple 
operators. */

/* PEMDAS/BODMAS stands for Parentheses, Exponents, Multiplication and Division (from left to right), 
Addition and Subtraction (from left to right). It is a set of rules that dictate the order in which mathematical operations 
should be performed to ensure consistent and accurate results. In JavaScript, as in mathematics, operations enclosed in 
parentheses are performed first, followed by exponents, then multiplication and division (evaluated from left to right), and 
finally addition and subtraction (also evaluated from left to right). Understanding and applying these rules is essential for 
correctly evaluating complex expressions in programming and mathematics. */

console.log(+true); /* Here we are using the unary plus operator (+) to convert the boolean value true to a number. 
In JavaScript, the unary plus operator attempts to convert its operand to a number. When applied to the boolean value true, 
it converts it to the numeric value 1. This demonstrates how JavaScript handles type coercion and conversion between different 
data types. */

//console.log(true+); 
/* Here it will throw an error because the unary plus operator cannot be applied to a boolean value in 
this context and to apply the operator, the boolean value must be converted to a number first. By this context we mean that 
the operator requires a numeric operand.
Then why it worked in the upper example? 
Because the boolean value true is being converted to a number (1) before the unary plus operator is applied. */


console.log(+""); /* Here we are using the unary plus operator (+) to convert an empty string ("") to a number. In JavaScript, 
the unary plus operator attempts to convert its operand to a number. When applied to an empty string, it converts it to the 
numeric value 0. This demonstrates how JavaScript handles type coercion and conversion between different data types, 
specifically from a string to a number. */

let num1, num2, num3

num1 = num2 = num3 = 2 + 2 /* Here we are using chained assignment to assign the result of the expression 2 + 2 to multiple 
variables (num1, num2,  and num3) in a single statement. The expression 2 + 2 evaluates to 4, and this value is assigned to 
num3 first, then to num2, and finally to num1. This demonstrates how chained assignment works in JavaScript, allowing multiple 
variables to be assigned the same value efficiently. */

let gameCounter = 100
++gameCounter; /* Here we are using the pre-increment operator (++) to increment the value of the variable gameCounter by 1. 
The pre-increment operator increases the value of the variable before it is used in any further expressions. 
In this case, gameCounter is initially 100, and after applying the pre-increment operator, its value becomes 101. This 
demonstrates how to use the pre-increment operator in JavaScript to modify the value of a numeric variable. */
console.log(gameCounter);

/* Prefix and Postfix Increment/Decrement Operators:
1. Prefix Increment (++variable): Increments the value of the variable by 1 before it is used in an expression. 
   Example: let x = 5; let y = ++x; // x becomes 6, y is assigned the value 6.

2. Postfix Increment (variable++): Increments the value of the variable by 1 after it is used in an expression. 
   Example: let x = 5; let y = x++; // y is assigned the value 5, then x becomes 6.

3. Prefix Decrement (--variable): Decrements the value of the variable by 1 before it is used in an expression. 
   Example: let x = 5; let y = --x; // x becomes 4, y is assigned the value 4.

4. Postfix Decrement (variable--): Decrements the value of the variable by 1 after it is used in an expression. 
   Example: let x = 5; let y = x--; // y is assigned the value 5, then x becomes 4.

These operators are commonly used in loops and other scenarios where you need to increment or decrement a variable's value. 
Understanding the difference between prefix and postfix forms is important for predicting the behavior of expressions that 
involve these operators. 

How to use them differently in different scenarios?
1. Use Prefix Increment/Decrement when you need the updated value immediately in the same expression. 
   Example: let x = 5; let y = ++x; // y will be 6, and x will also be 6.

2. Use Postfix Increment/Decrement when you want to use the current value of the variable before it is updated. 
   Example: let x = 5; let y = x++; // y will be 5, and x will become 6 after this line.

3. In loops, both forms can be used, but the choice depends on whether you need the incremented/decremented value for the 
   loop condition or not. 
   Example: for (let i = 0; i < 5; i++) { console.log(i); } // Postfix is commonly used here.

4. Be cautious when using these operators in complex expressions, as it can lead to confusion about the order of operations 
   and the final values of variables. 
   Example: let a = 1; let b = a++ + ++a; // This can be confusing and should be avoided for clarity.

In summary, choose the appropriate increment/decrement operator based on whether you need the updated value immediately or after 
the current expression is evaluated.

*/

let x = 5; let y = x++; z = ++x; /* Here we are demonstrating the use of both postfix (x++) and prefix (++x) increment operators in JavaScript.
1. The variable x is initially assigned the value 5.
2. The expression x++ uses the postfix increment operator, which means that the current value of x (5) is assigned to y first, 
   and then x is incremented by 1. As a result, after this operation, y becomes 5, and x becomes 6.
3. The expression ++x uses the prefix increment operator, which means that x is incremented by 1 before its value is used in 
   any further expressions. Since x was already incremented to 6 in the previous step, it now becomes 7 after this operation.

In summary:
- After executing these statements, the final values are:
  - x = 7 (incremented twice)
  - y = 5 (assigned the original value of x before the first increment)
  - z = 7 (assigned the value of x after the second increment)

This illustrates how both postfix and prefix increment operators work in JavaScript and how they affect the values of variables 
in expressions. */

console.log(x);
console.log(y);
console.log(z); /* Here we are logging the final values of the variables x, y, and z to the console. After executing the previous statements, the values are:
- x = 7 (incremented twice)
- y = 5 (assigned the original value of x before the first increment)
- z = 7 (assigned the value of x after the second increment)

This demonstrates how both postfix and prefix increment operators work in JavaScript and how they affect the values of variables 
in expressions. */


// link to study
// https://tc39.es/ecma262/multipage/abstract-operations.html#sec-type-conversion 