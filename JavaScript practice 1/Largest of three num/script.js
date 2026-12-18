let num1 = Number(prompt("Enter the first number:"));
let num2 = Number(prompt("Enter the second number:"));
let num3 = Number(prompt("Enter the third number:"));

if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
  console.log("Invalid input. Please enter valid numbers.");
} else {
  console.log(`Enter three numbers: ${num1}, ${num2}, ${num3}`);

  let largest;

  if (num1 >= num2 && num1 >= num3) {
    largest = num1;
  } else if (num2 >= num1 && num2 >= num3) {
    largest = num2;
  } else {
    largest = num3;
  }

  console.log(`The largest number is ${largest}.`);
}
