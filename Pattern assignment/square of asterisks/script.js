function printSquare(n) {
    let output = "";

    // Outer loop for rows
    for (let i = 0; i < n; i++) {
        let row = "";
        // Inner loop for columns
        for (let j = 0; j < n; j++) {
            row += "* ";
        }
        output += row.trim() + "\n";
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

    resultElement.textContent = printSquare(n);
}
