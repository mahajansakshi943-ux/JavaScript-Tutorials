function printHollowSquare(n) {
    let output = "";

    // Outer loop for rows (1 to n)
    for (let i = 1; i <= n; i++) {
        let row = "";

        // Inner loop for columns (1 to n)
        for (let j = 1; j <= n; j++) {
            // Print '*' on the first/last row or first/last column
            if (i === 1 || i === n || j === 1 || j === n) {
                row += "* ";
            } else {
                // Print two spaces inside to align with "* "
                row += "  ";
            }
        }

        output += row + "\n";
    }

    // Print to browser console as well
    console.log(output);
    return output;
}

function handlePrint() {
    const n = parseInt(document.getElementById("sizeInput").value);
    const resultElement = document.getElementById("result");

    if (isNaN(n) || n <= 0) {
        resultElement.textContent = "Please enter a valid positive number.";
        return;
    }

    resultElement.textContent = printHollowSquare(n);
}
