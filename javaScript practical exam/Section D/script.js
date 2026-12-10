// 1. Accept customer details
let customerName = prompt("Enter customer name:");
let numProducts = Number(prompt("Enter number of different products purchased:"));

if (!customerName || isNaN(numProducts) || numProducts <= 0) {
    console.log("Invalid input! Please refresh and enter valid customer and product details.");
} else {
    let totalAmount = 0;
    let totalQuantity = 0;

    // 2. Loop through each product to accept name, price, and quantity
    for (let i = 1; i <= numProducts; i++) {
        let productName = prompt("Enter name of product " + i + ":");
        let price = Number(prompt("Enter price of " + productName + ":"));
        let quantity = Number(prompt("Enter quantity of " + productName + ":"));

        if (isNaN(price) || price < 0 || isNaN(quantity) || quantity <= 0) {
            console.log("Invalid price or quantity entered for " + productName + ". Skipping item.");
        } else {
            totalAmount += price * quantity;
            totalQuantity += quantity;
        }
    }

    // 3. Calculate slab-based discount on total bill
    let discountRate = 0;
    if (totalAmount < 1000) {
        discountRate = 0;
    } else if (totalAmount <= 4999) {
        discountRate = 0.05;
    } else if (totalAmount <= 9999) {
        discountRate = 0.10;
    } else {
        discountRate = 0.15;
    }

    let discount = totalAmount * discountRate;

    // 4. Additional ₹100 discount if total quantity is more than 5
    let additionalDiscount = 0;
    if (totalQuantity > 5) {
        additionalDiscount = 100;
    }

    // 5. Calculate Final Amount
    let finalAmount = totalAmount - discount - additionalDiscount;
    if (finalAmount < 0) {
        finalAmount = 0;
    }

    // 6. Determine Customer Category
    let customerCategory = "Regular Customer";
    if (finalAmount > 10000) {
        customerCategory = "Premium Customer";
    }

    // 7. Display the complete bill summary matching the expected output
    console.log("Customer Name: " + customerName);
    console.log("");
    console.log("Total Products: " + totalQuantity);
    console.log("Total Amount: ₹" + totalAmount);
    console.log("Discount: ₹" + discount);
    console.log("Additional Discount: ₹" + additionalDiscount);
    console.log("Final Amount: ₹" + finalAmount);
    console.log("");
    console.log("Customer Category: " + customerCategory);
}
