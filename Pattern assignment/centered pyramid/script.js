function printPyramid(n) {
    let output = "";

    // Outer loop for each row (from 1 up to n)
    for (let i = 1; i <= n; i++) {
        let row = "";

        // First inner loop: add leading spaces to center the asterisks
        for (let s = 1; s <= n - i; s++) {
            row += " ";
        }

        // Second inner loop: add 'i' asterisks separated by spaces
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
    const n = parseInt(document.getElementById("heightInput").value);
    const resultElement = document.getElementById("result");

    if (isNaN(n) || n <= 0) {
        resultElement.textContent = "Please enter a valid positive number.";
        return;
    }

    resultElement.textContent = printPyramid(n);
}
