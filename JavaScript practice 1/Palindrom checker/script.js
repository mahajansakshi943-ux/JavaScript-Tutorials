let text = prompt("Enter a string:");

if (!text) {
  console.log("Please enter a valid string.");
} else {
  console.log(`Enter a string: ${text}`);

  // Convert to lowercase so capital letters like "Madam" still match
  let cleanText = text.toLowerCase();
  let reversedText = "";

  // Build the reversed string using a loop
  for (let i = cleanText.length - 1; i >= 0; i--) {
    reversedText += cleanText[i];
  }

  if (cleanText === reversedText) {
    console.log(`${text} is a palindrome.`);
  } else {
    console.log(`${text} is not a palindrome.`);
  }
}
