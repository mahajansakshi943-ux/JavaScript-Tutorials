function printNumberPyramid(n) {
    let output = "";

    // Outer loop for each row (from 1 up to n)
    for (let i = 1; i <= n; i++) {
        let row = "";

        // Add leading spaces to center the row
        for (let s = 1; s <= n - i; s++) {
            row += " ";
        }

        // Add (2 * i - 1) copies of the current row number 'i'
        for (let j = 1; j <= (2 * i - 1); j++) {
            row += i;
        }

        output += row + "\n";
    }

    // Print to browser console as well
    console.log(output);
    return output;
}

function handlePrint() {
    const n = parseInt(document.getElementById("heightInput").value);
    const resultElement = document.getElementById("result");

    if (isNaN(n) || n <= 0) {
        resultElement.textContent = "Please enter a valid positive number.";
        return;
    }

    resultElement.textContent = printNumberPyramid(n);
}
