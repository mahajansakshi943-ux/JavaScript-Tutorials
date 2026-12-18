function checkLeapYear() {
    // Get the year entered by the user
    const year = parseInt(document.getElementById("yearInput").value);
    const resultElement = document.getElementById("result");

    // Validate input
    if (isNaN(year)) {
        resultElement.textContent = "Please enter a valid year.";
        return;
    }

    // Check leap year conditions
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        resultElement.textContent = year + " is a leap year.";
    } else {
        resultElement.textContent = year + " is not a leap year.";
    }
}
