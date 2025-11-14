

// --- Q1: Alerts ---
// Task: Display a welcome message to the user.
alert("Welcome to my JavaScript Assignment!");

// --- Q2: Variables for Strings ---
// Task: Create a variable to store your name and display it.
let myName = "Alex"; // You can replace "Alex" with your name.
console.log("Q2 Result:", myName);

// --- Q3: Variables for Numbers ---
// Task: Create two numbers, perform addition, and display the result.
let num1 = 10;
let num2 = 25;
let sum = num1 + num2;
console.log("Q3 Result (10 + 25):", sum); // Output: The sum is: 35

// --- Q4: Variable Names: Legal and Illegal ---
// Task: Write 5 legal and 5 illegal names. Explain illegal names in comments.
console.log("--- Q4: Variable Names (See comments in file) ---");
// --- 5 LEGAL Variable Names ---
let userAge;
let $price;
let _totalScore;
let name1;
let myFirstName;

// --- 5 ILLEGAL Variable Names ---
// let 1name;     // ILLEGAL: Cannot start with a number.
// let my-name;   // ILLEGAL: Cannot contain hyphens (-).
// let var;       // ILLEGAL: Cannot use a reserved keyword.
// let user age;  // ILLEGAL: Cannot contain spaces.
// let @username; // ILLEGAL: Cannot start with special symbols other than $ or _.

// --- Q5: Math Expressions: Familiar Operators ---
// Task: Perform addition, subtraction, multiplication, and division.
console.log("--- Q5: Familiar Operators ---");
let a = 50;
let b = 10;

// Addition
let additionResult = a + b;
console.log("Addition (50 + 10):", additionResult); // Output: 60

// Subtraction
let subtractionResult = a - b;
console.log("Subtraction (50 - 10):", subtractionResult); // Output: 40

// Multiplication
let multiplicationResult = a * b;
console.log("Multiplication (50 * 10):", multiplicationResult); // Output: 500

// Division
let divisionResult = a / b;
console.log("Division (50 / 10):", divisionResult); // Output: 5

// --- Q6: Math Expressions: Unfamiliar Operators ---
console.log("--- Q6: Unfamiliar Operators ---");

// Q6a: Modulus (%) Operator
// Task: Check if a number is even or odd using %.
let numberToCheck = 17;
let remainder = numberToCheck % 2;

if (remainder === 0) {
  console.log("Q6a Result:", numberToCheck + " is even.");
} else {
  console.log("Q6a Result:", numberToCheck + " is odd."); // This will be the output
}

// Q6b: Pre/Post Increment & Decrement Operators
// Task: Use ++ (pre/post) and -- (pre/post) and explain.
console.log("--- Q6b: Increment/Decrement ---");
let x = 10;
console.log("Post-Increment (x++):", x++); // Logs 10
console.log("After post-increment:", x);   // Logs 11

x = 10; // Reset x
console.log("Pre-Increment (++x):", ++x); // Logs 11
console.log("After pre-increment:", x);  // Logs 11

x = 10; // Reset x
console.log("Post-Decrement (x--):", x--); // Logs 10
console.log("After post-decrement:", x);   // Logs 9

x = 10; // Reset x
console.log("Pre-Decrement (--x):", --x); // Logs 9
console.log("After pre-decrement:", x);  // Logs 9

// --- Q7: Concatenating Text Strings ---
// Task: Combine two string variables (e.g., first and last name).
let firstName = "John";
let lastName = "Doe";
let message = "Hello, my name is " + firstName + " " + lastName + ".";
console.log("Q7 Result:", message); // Output: Hello, my name is John Doe.

// --- Q8: Prompts ---
// Task: Ask the user for their favorite color and display a message.
let favoriteColor = prompt("What is your favorite color?");
alert("Your favorite color is " + favoriteColor + "!");

// --- Q9: if Statements ---
// Task: Check if a number is greater than 10. Display a message if true.
let myNumber = 12;
if (myNumber > 10) {
  console.log("Q9 Result: The number " + myNumber + " is greater than 10.");
}
// This second check will not run or output anything
let anotherNumber = 5;
if (anotherNumber > 10) {
  console.log("This message will not appear.");
}

// --- Q10: Comparison Operators ---
// Task: Compare == and ===. Explain the difference in comments.
console.log("--- Q10: Comparison Operators ---");
let numValue = 7;
let stringValue = "7";

// == (Loose Equality) - Compares value after type conversion.
console.log('Q10 Result (7 == "7"):', numValue == stringValue); // Output: true

// === (Strict Equality) - Compares value AND type. No conversion.
console.log('Q10 Result (7 === "7"):', numValue === stringValue); // Output: false

// --- Q11: if...else and else if Statements ---
// Task: Ask the user for marks and show grade.
let marksInput = prompt("Enter your marks (0-100):");
let marks = parseFloat(marksInput);

if (marks >= 80 && marks <= 100) {
  alert("You got an A Grade.");
} else if (marks >= 60 && marks <= 79) {
  alert("You got a B Grade.");
} else if (marks >= 40 && marks <= 59) {
  alert("You got a C Grade.");
} else if (marks < 40) {
  alert("Fail.");
} else {
  alert("Invalid input. Please enter a number between 0 and 100.");
}

// --- Bonus Task: Simple Calculator ---
// Task: Ask for two numbers and an operator. Display the result.
let firstNumInput = prompt("CALCULATOR: Enter the first number:");
let operator = prompt("CALCULATOR: Enter an operator (+, -, *, /):");
let secondNumInput = prompt("CALCULATOR: Enter the second number:");

// Convert string inputs to numbers
let numA = parseFloat(firstNumInput);
let numB = parseFloat(secondNumInput);

let result;

// Perform the calculation
if (operator === "+") {
  result = numA + numB;
} else if (operator === "-") {
  result = numA - numB;
} else if (operator === "*") {
  result = numA * numB;
} else if (operator === "/") {
  if (numB === 0) {
    result = "Error: Cannot divide by zero.";
  } else {
    result = numA / numB;
  }
} else {
  result = "Error: Invalid operator.";
}

// Display the final result
alert("Calculator Result: " + result);

console.log("--- All tasks complete" )
