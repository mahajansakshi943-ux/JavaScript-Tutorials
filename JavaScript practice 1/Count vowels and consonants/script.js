let text = prompt("Enter a string:");

if (!text) {
  console.log("Please enter a valid string.");
} else {
  console.log(`Enter a string: ${text}`);

  let vowelsCount = 0;
  let consonantsCount = 0;
  const vowels = "aeiou";
  const lowerText = text.toLowerCase();

  for (let i = 0; i < lowerText.length; i++) {
    let char = lowerText[i];

    // Check if the character is a letter from 'a' to 'z' (ignores spaces & punctuation)
    if (char >= "a" && char <= "z") {
      if (vowels.includes(char)) {
        vowelsCount++;
      } else {
        consonantsCount++;
      }
    }
  }

  console.log(`Vowels: ${vowelsCount}`);
  console.log(`Consonants: ${consonantsCount}`);
}
