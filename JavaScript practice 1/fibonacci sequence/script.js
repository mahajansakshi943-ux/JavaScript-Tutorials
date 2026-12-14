function generateFibonacci() {
    // Get the number of terms entered by the user
    const n = parseInt(document.getElementById("termsInput").value);
    const resultElement = document.getElementById("result");

    // Validate input (must be a positive integer)
    if (isNaN(n) || n <= 0) {
        resultElement.textContent = "Please enter a valid positive number of terms.";
        return;
    }

    let sequence = [];
    let a = 0, b = 1;

    // Generate Fibonacci sequence up to N terms
    for (let i = 0; i < n; i++) {
        sequence.push(a);
        let nextTerm = a + b;
        a = b;
        b = nextTerm;
    }

    // Display the output matching the example format
    resultElement.textContent = "Fibonacci sequence: " + sequence.join(", ");
}
