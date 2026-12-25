console.log(2 > 1); /* Here we are using the greater than operator (>) to compare two numeric values, 2 and 1. 
The expression 2 > 1 evaluates to true because 2 is indeed greater than 1. This demonstrates how to use comparison operators 
in JavaScript to evaluate relationships between values. */

console.log(2 >= 1); /* Here we are using the greater than or equal to operator (>=) to compare two numeric values, 2 and 1. 
The expression 2 >= 1 evaluates to true because 2 is indeed greater than or equal to 1. */

console.log(2 < 1); /* Here we are using the less than operator (<) to compare two numeric values, 2 and 1. 
The expression 2 < 1 evaluates to false because 2 is not less than 1. */

console.log(2 == 1); /* Here we are using the equality operator (==) to compare two numeric values, 2 and 1. 
The expression 2 == 1 evaluates to false because 2 is not equal to 1. */

console.log(2 != 1); /* Here we are using the inequality operator (!=) to compare two numeric values, 2 and 1. 
The expression 2 != 1 evaluates to true because 2 is not equal to 1. */

console.log(null == 0); /* Here we are using the equality operator (==) to compare null with a numeric value 0. 
The expression null == 0 evaluates to false because null is only loosely equal to undefined, and not equal to any other value. */

console.log(null === 0); /* Here we are using the strict equality operator (===) to compare null with a numeric value 0. 
The expression null === 0 evaluates to false because the types are different (null vs. number). */


console.log("2" > 1); /* Here we are using the greater than operator (>) to compare a string "2" with a numeric value 1. 
The string "2" is converted to a number (2) before the comparison, so the expression evaluates to true. */

console.log("02" > 1); /* Here we are using the greater than operator (>) to compare a string "02" with a numeric value 1. 
The string "02" is converted to a number (2) before the comparison, so the expression evaluates to true. */

console.log(null > 0); /* Here we are using the greater than operator (>) to compare null with a numeric value 0. null 
is converted to 0 before the comparison, so the expression evaluates to false. */

console.log(null == 0); /* Here we are using the equality operator (==) to compare null with a numeric value 0. 
The expression null == 0 evaluates to false because null is only loosely equal to undefined, and not equal to any other value. */

console.log(null < 0); /* Here we are using the less than operator (<) to compare null with a numeric value 0. 
null is converted to 0 before the comparison, so the expression evaluates to false. */

console.log(null >= 0); /* Here we are using the greater than or equal to operator (>=) to compare null with a numeric value 0. 
null is converted to 0 before the comparison, so the expression evaluates to true. */

console.log(undefined == 0); /* Here we are using the equality operator (==) to compare undefined with a numeric value 0. 
undefined is converted to NaN before the comparison, so the expression evaluates to false. */

console.log(undefined > 0); /* Here we are using the greater than operator (>) to compare undefined with a numeric value 0. 
undefined is converted to NaN before the comparison, so the expression evaluates to false. */

console.log(undefined < 0); /* Here we are using the less than operator (<) to compare undefined with a numeric value 0. 
undefined is converted to NaN before the comparison, so the expression evaluates to false. */

// === 

console.log("2" === 2); /* Here we are using the strict equality operator (===) to compare a string "2" with a numeric value 2. 
Since the types are different (string vs. number), the expression evaluates to false. */

/* 

Difference between == and ===:

The equality operator (==) performs type coercion, meaning it converts the operands to the same type before making the comparison. 
For example, when comparing a string "2" with a number 2 using ==, the string is converted to a number, and the comparison evaluates 
to true.

On the other hand, the strict equality operator (===) does not perform type coercion. It checks both the value and the type of the 
operands. If the types are different, the comparison evaluates to false. In the case of "2" === 2, since one operand is a string 
and the other is a number, the comparison evaluates to false. 

*/