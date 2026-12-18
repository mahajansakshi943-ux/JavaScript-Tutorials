let number = parseInt(prompt("Enter a number:"));
let sum = 0;
let digits = [];

if (isNaN(number) || number < 0) {
  console.log("Please enter a valid positive number.");
} else {
  let temp = number;

  do {
    let lastDigit = temp % 10;        // Extract the last digit
    digits.unshift(lastDigit);        // Add digit to the front of the array
    sum += lastDigit;                 // Add digit to the total sum
    temp = Math.floor(temp / 10);     // Remove the last digit
  } while (temp > 0);

  console.log(`Enter a number: ${number}`);
  console.log(digits.join("+"));
  console.log(`    Sum of digits: ${sum}`);
}
