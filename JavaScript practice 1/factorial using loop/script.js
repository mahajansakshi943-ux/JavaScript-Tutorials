let number = parseInt(prompt("Enter a number:"));

if (isNaN(number) || number < 0) {
  console.log("Please enter a valid non-negative integer.");
} else {
  console.log(`Enter a number: ${number}`);

  let factorial = 1;
  let current = number;
  let steps = [];

  while (current >= 1) {
    factorial *= current;
    steps.push(current);
    current--;
  }

  console.log(`Factorial of ${number}: ${factorial}`);

  if (number > 0) {
    console.log(steps.join(" * "));
  }
}
