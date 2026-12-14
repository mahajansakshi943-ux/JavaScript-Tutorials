let count = parseInt(prompt("How many numbers?"));

if (isNaN(count) || count <= 0) {
  console.log("Please enter a valid positive count.");
} else {
  console.log(`How many numbers? ${count}`);

  let sum = 0;
  let numbers = [];

  for (let i = 1; i <= count; i++) {
    let num = Number(prompt(`Enter number ${i} of ${count}:`));

    if (isNaN(num)) {
      console.log("Invalid number entered. Please try again.");
      i--; // Repeat this step if the input wasn't a valid number
    } else {
      numbers.push(num);
      sum += num;
    }
  }

  let average = sum / count;

  console.log(`Enter the numbers: ${numbers.join(", ")}`);
  console.log(`Sum: ${sum}`);
  console.log(`Average: ${average}`);
}
