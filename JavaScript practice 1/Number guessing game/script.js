let systemGENerateNumber = Math.floor(Math.random() * 10) + 1;
console.log(systemGENerateNumber);

let userNumber;
do {
  userNumber = parseInt(prompt("Enter a number"));
  console.log(userNumber);
  if (userNumber < systemGENerateNumber) {
    console.log("Too low! Try again.");
  } else if (userNumber > systemGENerateNumber) {
    console.log("Too high! Try again.");
  }
} while (userNumber !== systemGENerateNumber);
console.log("Correct! You guessed the number.");
