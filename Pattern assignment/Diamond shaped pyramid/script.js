function printDiamond(n) {
    let output = "";

    // Top half of the diamond (rows 1 to n)
    for (let i = 1; i <= n; i++) {
        let row = "";
        for (let s = 1; s <= n - i; s++) {
            row += " ";
        }
        for (let j = 1; j <= i; j++) {
            row += "* ";
        }
        output += row + "\n";
    }

    // Bottom half of the diamond (rows n - 1 down to 1)
    for (let i = n - 1; i >= 1; i--) {
        let row = "";
        for (let s = 1; s <= n - i; s++) {
            row += " ";
        }
        for (let j = 1; j <= i; j++) {
            row += "* ";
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

    resultElement.textContent = printDiamond(n);
}
