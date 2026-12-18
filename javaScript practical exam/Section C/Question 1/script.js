// Accept a username from the user
let username = prompt("Enter a username:");

if (username === null) {
    console.log("Validation cancelled.");
} else {
    let isValid = true;
    let reasons = [];

    // Condition 1: Must contain at least 5 characters
    if (username.length < 5) {
        isValid = false;
        reasons.push("Username must contain at least 5 characters.");
    }

    // Check spaces and digits using a loop and string indexing
    let hasSpace = false;
    let hasNumber = false;

    for (let i = 0; i < username.length; i++) {
        let ch = username[i];

        if (ch === " ") {
            hasSpace = true;
        }
        if (ch >= "0" && ch <= "9") {
            hasNumber = true;
        }
    }

    // Condition 2: Must not contain spaces
    if (hasSpace) {
        isValid = false;
        reasons.push("Username must not contain spaces.");
    }

    // Condition 3: Must start with an alphabet
    if (username.length > 0) {
        let firstChar = username[0];
        let isAlphabet = (firstChar >= "a" && firstChar <= "z") || (firstChar >= "A" && firstChar <= "Z");

        if (!isAlphabet) {
            isValid = false;
            reasons.push("Username must start with an alphabet (A-Z or a-z).");
        }
    }

    // Condition 4: Must contain at least one number
    if (!hasNumber) {
        isValid = false;
        reasons.push("Username must contain at least one number.");
    }

    // Condition 5: Must not end with a number
    if (username.length > 0) {
        let lastChar = username[username.length - 1];
        if (lastChar >= "0" && lastChar <= "9") {
            isValid = false;
            reasons.push("Username must not end with a number.");
        }
    }

    // Display final validation result and reasons
    console.log("Entered Username: \"" + username + "\"");
    if (isValid) {
        console.log("Result: VALID username!");
    } else {
        console.log("Result: INVALID username.");
        console.log("Reasons:");
        for (let i = 0; i < reasons.length; i++) {
            console.log("- " + reasons[i]);
        }
    }
}
