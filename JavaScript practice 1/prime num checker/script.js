let number = parseInt(prompt("Enter a number:"));
let isPrime = true;

if (isNaN(number)) {
  console.log("Please enter a valid number.");
} else {
  console.log(`Enter a number: ${number}`);

  if (number <= 1) {
    isPrime = false;
  } else {
    for (let i = 2; i < number; i++) {
      if (number % i === 0) {
        isPrime = false;
        break; // Stop checking as soon as a divisor is found
      }
    }
  }

  if (isPrime) {
    console.log(`${number} is a prime number.`);
  } else {
    console.log(`${number} is not a prime number.`);
  }
}
