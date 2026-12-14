

function checkArmstrong() {
    // Get the number entered by the user
    const numStr = document.getElementById("numInput").value;
    const num = parseInt(numStr);
    const resultElement = document.getElementById("result");

    // Validate input
    if (isNaN(num) || num < 0) {
        resultElement.textContent = "Please enter a valid positive number.";
        return;
    }

    // Count the number of digits
    const power = numStr.length;
    let sum = 0;

    // Loop through each digit and add (digit ^ power) to sum
    for (let i = 0; i < power; i++) {
        const digit = parseInt(numStr[i]);
        sum += Math.pow(digit, power);
    }

    // Compare sum with the original number
    if (sum === num) {
        resultElement.textContent = num + " is an Armstrong number.";
    } else {
        resultElement.textContent = num + " is not an Armstrong number.";
    }
}
