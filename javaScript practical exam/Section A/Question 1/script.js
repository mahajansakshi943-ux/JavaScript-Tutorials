// 1. Take input from the user using prompt()
let input = prompt("Enter the total number of electricity units consumed:");
let units = Number(input);

// Initialize variables
let electricityCharges = 0;
let surcharge = 0;
let finalBill = 0;

// 2. Validate input and calculate slab-based charges
if (units < 0 || isNaN(units)) {
    console.log("Invalid input! Please refresh and enter a valid positive number of units.");
} else {
    // Slab 1: First 100 units at ₹2 per unit
    if (units <= 100) {
        electricityCharges = units * 2;
    } 
    // Slab 2: Next 100 units (101 to 200) at ₹3 per unit
    else if (units <= 200) {
        electricityCharges = (100 * 2) + ((units - 100) * 3);
    } 
    // Slab 3: Above 200 units at ₹5 per unit
    else {
        electricityCharges = (100 * 2) + (100 * 3) + ((units - 200) * 5);
    }

    // 3. Check additional condition: Add 5% surcharge if total bill exceeds ₹1,000
    if (electricityCharges > 1000) {
        surcharge = electricityCharges * 0.05;
    }

    // 4. Calculate Final Bill Amount
    finalBill = electricityCharges + surcharge;

    // 5. Display the results in the console
    console.log("----- Electricity Bill Summary -----");
    console.log("Units consumed: " + units);
    console.log("Electricity charges: ₹" + electricityCharges.toFixed(2));
    console.log("Surcharge: ₹" + surcharge.toFixed(2));
    console.log("Final bill amount: ₹" + finalBill.toFixed(2));
}
