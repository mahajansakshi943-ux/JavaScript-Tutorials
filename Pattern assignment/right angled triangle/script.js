function printTriangle(n) {
    let output = "";

    // Outer loop for each row (from 1 up to n)
    for (let i = 1; i <= n; i++) {
        let row = "";
        // Inner loop prints 'i' asterisks on the i-th row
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

    resultElement.textContent = printTriangle(n);
}
