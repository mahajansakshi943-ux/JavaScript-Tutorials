let input = prompt("Enter a number (n):");
let n = Number(input);

if (isNaN(n) || n <= 0 || !Number.isInteger(n)) {
    console.log("Invalid input! Please enter a positive whole number.");
} else {
    console.log("--- Ascending Pattern ---");
    for (let i = 1; i <= n; i++) {
        let row = "";
        for (let j = 1; j <= i; j++) {
            row += j;
        }
        console.log(row);
    }

    console.log("\n--- Reverse Pattern ---");
    for (let i = n; i >= 1; i--) {
        let row = "";
        for (let j = 1; j <= i; j++) {
            row += j;
        }
        console.log(row);
    }
}
