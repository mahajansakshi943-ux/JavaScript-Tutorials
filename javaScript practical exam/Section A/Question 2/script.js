let input = prompt("Enter a number:");
let num = Number(input);

if (input === null || input.trim() === "" || isNaN(num)) {
    console.log("Invalid input! Please refresh and enter a valid number.");
} else {
    console.log("----- Number Classification for: " + num + " -----");

    if (num > 0) {
        console.log("Sign: Positive number");
    } else if (num < 0) {
        console.log("Sign: Negative number");
    } else {
        console.log("Sign: Zero");
    }

    if (num !== 0) {
        if (num % 2 === 0) {
            console.log("Parity: Even number");
        } else {
            console.log("Parity: Odd number");
        }
    } else {
        console.log("Parity: Not applicable (number is zero)");
    }

    if (num % 3 === 0 && num % 5 === 0) {
        console.log("Divisibility: Divisible by both 3 and 5");
    } else {
        console.log("Divisibility: NOT divisible by both 3 and 5");
    }

    let absNum = Math.abs(num);

    if (Number.isInteger(num) && absNum >= 10 && absNum <= 99) {
        console.log("Digit Count: Two-digit number");
    } else if (Number.isInteger(num) && absNum >= 100 && absNum <= 999) {
        console.log("Digit Count: Three-digit number");
    } else {
        console.log("Digit Count: Other number");
    }
}
