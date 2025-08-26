// Explanation of Booleans in JavaScript
// A Boolean is a data type that can only be true or false.
// Booleans are used to make decisions in code, especially with conditions and comparisons.
let isAdult = true;      // This variable is a boolean and is set to true
let isStudent = false;   // This variable is a boolean and is set to false

let age1 = "18";
let canVote = (age1 >= 18); // canVote will be true because age is 18

if (canVote) {
  console.log("You can vote!");
} else {
  console.log("You cannot vote.");
}
// Comparison Operators
// Comparison operators return boolean values:
let x = 5;
console.log(x == 8); // false
console.log(x != 8); // true
console.log(x > 8);  // false
console.log(x < 8);  // true

// Exercise
// Try this:

// Create a variable called temperature and set it to any number.
// Write a boolean expression to check if temperature is greater than 30.
// Use an if statement to print "It's hot!" if the expression is true, otherwise print "It's not hot."
let temperature = 28; // Change this value to test

if (temperature > 30) {
  console.log("It's hot!");
} else {
  console.log("It's not hot.");
}



// The operator == means "equal to".
// It checks if two values are the same and returns true if they are equal, otherwise it returns false

Example:


// let x = 5;
console.log(x == 8); // false, because 5 is not equal to 8
console.log(x == 5); // true, because 5 is equal to 5

// The operator != means "not equal to".
// It checks if two values are different and returns true if they are not equal, otherwise it returns false.


// Example:
// let x = 5;
console.log(x != 8); // true, because 5 is not equal to 8
console.log(x != 5); // false, because 5 is equal to 5

// The operator <= means "less than or equal to".
// It checks if the value on the left is smaller than or equal to the value on the right and returns true if it is, otherwise it returns false.

Example:

// let x = 5;
console.log(x <= 8); // true, because 5 is less than 8
console.log(x <= 5); // true, because 5 is equal to 5
console.log(x <= 3); // false, because 5 is not less than or equal to 3

// The operator >= means "greater than or equal to".
// It checks if the value on the left is bigger than or equal to the value on the right and returns true if it is, otherwise it returns false.

Example:
let age = 18;
console.log(age >= 18); // true, because 18 is equal to 18
console.log(age >= 21); // false, because 18 is not greater than or equal to 21