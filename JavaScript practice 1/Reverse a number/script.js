let number = parseInt(prompt("Enter a number:"));

if (isNaN(number)) {
  console.log("Please enter a valid number.");
} else {
  console.log(`Enter a number: ${number}`);

  let temp = Math.abs(number); // Handle negative numbers safely
  let reversed = 0;

  while (temp > 0) {
    let lastDigit = temp % 10;             // Extract the last digit
    reversed = reversed * 10 + lastDigit;  // Append digit to reversed number
    temp = Math.floor(temp / 10);          // Remove the last digit
  }

  // Restore negative sign if the original number was negative
  if (number < 0) {
    reversed = -reversed;
  }

  console.log(`Reversed number: ${reversed}`);
}
