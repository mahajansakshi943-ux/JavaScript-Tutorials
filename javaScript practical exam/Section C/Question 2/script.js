// Accept a sentence from the user
let sentence = prompt("Enter a sentence:", "JavaScript is easy to learn");

if (sentence === null || sentence.trim() === "") {
    console.log("Invalid input! Please enter a valid sentence.");
} else {
    let charCount = 0;
    let vowelCount = 0;
    let consonantCount = 0;
    let spaceCount = 0;
    let reversedSentence = "";

    let currentWord = "";
    let longestWord = "";

    // Loop through the sentence from start to end
    for (let i = 0; i < sentence.length; i++) {
        let ch = sentence[i];
        let lowerCh = ch.toLowerCase();

        // 1 & 4. Count spaces and characters (excluding spaces)
        if (ch === " ") {
            spaceCount++;

            // Check if the completed word is the longest so far
            if (currentWord.length > longestWord.length) {
                longestWord = currentWord;
            }
            currentWord = ""; // Reset for the next word
        } else {
            charCount++;
            currentWord += ch; // Build the current word character by character

            // 2 & 3. Check if the character is an alphabet (vowel or consonant)
            if (lowerCh >= "a" && lowerCh <= "z") {
                if (
                    lowerCh === "a" ||
                    lowerCh === "e" ||
                    lowerCh === "i" ||
                    lowerCh === "o" ||
                    lowerCh === "u"
                ) {
                    vowelCount++;
                } else {
                    consonantCount++;
                }
            }
        }
    }

    // Check the very last word after the loop finishes
    if (currentWord.length > longestWord.length) {
        longestWord = currentWord;
    }

    // 5. Build the reversed sentence using backward indexing
    for (let i = sentence.length - 1; i >= 0; i--) {
        reversedSentence += sentence[i];
    }

    // Display all results in the console
    console.log("----- Word Analyzer Results -----");
    console.log("Original Sentence: \"" + sentence + "\"");
    console.log("1. Total characters (excluding spaces): " + charCount);
    console.log("2. Number of vowels: " + vowelCount);
    console.log("3. Number of consonants: " + consonantCount);
    console.log("4. Number of spaces: " + spaceCount);
    console.log("5. Reversed sentence: " + reversedSentence);
    console.log("6. Longest word: " + longestWord);
}
