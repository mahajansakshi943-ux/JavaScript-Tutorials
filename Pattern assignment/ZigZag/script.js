function printZigZag(n) {
    let output = "";
    const cols = 15; // Width to display two full zig-zag waves

    // Loop through each row (1 to n)
    for (let r = 1; r <= n; r++) {
        let row = "";

        // Loop through each column (1 to cols)
        for (let c = 1; c <= cols; c++) {
            // Check diagonal wave conditions matching the example pattern
            if (
                (r + c) % 8 === 5 || 
                (c - r) % 8 === 3 || 
                (c - r + 8) % 8 === 3
            ) {
                row += "*";
            } else {
                row += " ";
            }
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

    if (isNaN(n) || n < 2) {
        resultElement.textContent = "Please enter a valid number (2 or greater).";
        return;
    }

    resultElement.textContent = printZigZag(n);
}
