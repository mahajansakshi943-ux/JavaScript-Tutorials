function findDivisors() {
    // Get the number entered by the user
    const num = parseInt(document.getElementById("numInput").value);
    const resultElement = document.getElementById("result");

    // Validate input (must be a positive integer)
    if (isNaN(num) || num <= 0) {
        resultElement.textContent = "Please enter a valid positive number.";
        return;
    }

    let divisors = [];

    // Loop from 1 up to the given number to find divisors
    for (let i = 1; i <= num; i++) {
        if (num % i === 0) {
            divisors.push(i);
        }
    }

    // Display the output matching the example format
    resultElement.textContent = "Divisors of " + num + ": " + divisors.join(", ");
}
