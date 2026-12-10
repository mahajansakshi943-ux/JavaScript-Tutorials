// Initialize starting balance and user choice variable
let balance = 10000;
let choice;

// Use do...while loop to display the menu repeatedly until user exits
do {
    let menu = "===== Digital ATM Menu =====\n" +
               "1. Check Balance\n" +
               "2. Deposit Money\n" +
               "3. Withdraw Money\n" +
               "4. Exit\n\n" +
               "Enter your choice (1-4):";

    let input = prompt(menu);

    // Handle if the user clicks "Cancel" on the prompt box
    if (input === null) {
        choice = 4;
    } else {
        choice = Number(input);
    }

    // Use switch statement to handle menu options
    switch (choice) {
        case 1:
            // Option 1: Check Balance
            let balanceMsg = "Your current balance is: ₹" + balance;
            alert(balanceMsg);
            console.log(balanceMsg);
            break;

        case 2:
            // Option 2: Deposit Money
            let depositAmount = Number(prompt("Enter amount to deposit:"));

            if (isNaN(depositAmount) || depositAmount <= 0) {
                let errMsg = "Invalid deposit! Amount must be greater than ₹0.";
                alert(errMsg);
                console.log(errMsg);
            } else {
                balance += depositAmount;
                let depMsg = "Successfully deposited ₹" + depositAmount + ".\nUpdated Balance: ₹" + balance;
                alert(depMsg);
                console.log(depMsg);
            }
            break;

        case 3:
            // Option 3: Withdraw Money
            let withdrawAmount = Number(prompt("Enter amount to withdraw (in multiples of 100):"));

            if (isNaN(withdrawAmount) || withdrawAmount <= 0) {
                let errMsg = "Invalid withdrawal! Please enter a positive amount.";
                alert(errMsg);
                console.log(errMsg);
            } else if (withdrawAmount > balance) {
                let errMsg = "Insufficient balance! Available balance is ₹" + balance;
                alert(errMsg);
                console.log(errMsg);
            } else if (withdrawAmount % 100 !== 0) {
                let errMsg = "Invalid amount! Withdrawal amount must be a multiple of 100.";
                alert(errMsg);
                console.log(errMsg);
            } else {
                balance -= withdrawAmount;
                let withMsg = "Please collect your cash: ₹" + withdrawAmount + ".\nRemaining Balance: ₹" + balance;
                alert(withMsg);
                console.log(withMsg);
            }
            break;

        case 4:
            // Option 4: Exit
            let exitMsg = "Thank you for using the Digital ATM. Goodbye!";
            alert(exitMsg);
            console.log(exitMsg);
            break;

        default:
            // Handle invalid menu numbers (e.g., 5, 0, or letters)
            let invalidMsg = "Invalid choice! Please select a number between 1 and 4.";
            alert(invalidMsg);
            console.log(invalidMsg);
            break;
    }

} while (choice !== 4);
