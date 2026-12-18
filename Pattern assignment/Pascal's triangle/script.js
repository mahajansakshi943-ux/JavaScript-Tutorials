function printPascalsTriangle(n) {
    let output = "";

    // Outer loop for each row (0 to n - 1)
    for (let i = 0; i < n; i++) {
        let row = "";

        // Add leading spaces to center the triangle
        for (let s = 0; s < n - i - 1; s++) {
            row += " ";
        }

        // First value in every row is always 1
        let value = 1;
        for (let j = 0; j <= i; j++) {
            row += value + " ";
            // Compute the next binomial coefficient in the row
            value = (value * (i - j)) / (j + 1);
        }

        output += row + "\n";
    }

    // Print to browser console as well
    console.log(output);
    return output;
}

function handlePrint() {
    const n = parseInt(document.getElementById("rowsInput").value);
    const resultElement = document.getElementById("result");

    if (isNaN(n) || n <= 0) {
        resultElement.textContent = "Please enter a valid positive number.";
        return;
    }

    resultElement.textContent = printPascalsTriangle(n);
}
