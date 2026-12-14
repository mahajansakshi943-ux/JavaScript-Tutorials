function printInvertedTriangle(n) {
    let output = "";

    // Outer loop counts down from n to 1
    for (let i = n; i >= 1; i--) {
        let row = "";
        // Inner loop prints 'i' asterisks on the current row
        for (let j = 1; j <= i; j++) {
            row += "* ";
        }
        output += row.trim() + "\n";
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

    resultElement.textContent = printInvertedTriangle(n);
}
