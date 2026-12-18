const inputPara = document.getElementById("inputpara");
const resultDiv = document.getElementById("result");
const allButtons = document.querySelectorAll(".col button");

// Highlights the clicked button in dark charcoal
allButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    allButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

// 1. Count the number of vowels in a given string
function countVowels() {
  const str = inputPara.value;
  const vowels = "aeiouAEIOU";
  let count = 0;

  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) {
      count++;
    }
  }

  resultDiv.innerText = `Total Vowels: ${count}`;
}

// 2. Check if a string is a palindrome
function checkPalindrome() {
  const rawStr = inputPara.value.trim();
  if (rawStr === "") {
    resultDiv.innerText = "Please enter a string first";
    return;
  }

  const cleanStr = rawStr.toLowerCase().replace(/[^a-z0-9]/g, "");
  const reversedStr = cleanStr.split("").reverse().join("");

  if (cleanStr === reversedStr) {
    resultDiv.innerText = `"${rawStr}" is a Palindrome`;
  } else {
    resultDiv.innerText = `"${rawStr}" is NOT a Palindrome`;
  }
}

// 3. Extract the first word of a sentence
function extractFirstWord() {
  const str = inputPara.value.trim();
  if (str === "") {
    resultDiv.innerText = "Please enter a sentence first";
    return;
  }

  const firstWord = str.split(/\s+/)[0];
  resultDiv.innerText = `First Word: ${firstWord}`;
}

// 4. Replace all spaces in a string with hyphens (-)
function replaceSpacesWithHyphen() {
  const str = inputPara.value;
  if (str === "") {
    resultDiv.innerText = "Please enter a string first";
    return;
  }

  resultDiv.innerText = str.replaceAll(" ", "-");
}

// 5. Split a string into an array of words
function splitIntoWords() {
  const str = inputPara.value.trim();
  if (str === "") {
    resultDiv.innerText = "Please enter a string first";
    return;
  }

  const wordsArray = str.split(/\s+/);
  console.log("Words Array:", wordsArray);
  resultDiv.innerText = `Array (${wordsArray.length} words): [${wordsArray.map(w => `"${w}"`).join(", ")}]`;
}

// 6. Convert the first letter of each word in a string to uppercase (Title Case)
function toTitleCase() {
  const str = inputPara.value.trim();
  if (str === "") {
    resultDiv.innerText = "Please enter a string first";
    return;
  }

  const titleCased = str
    .toLowerCase()
    .split(" ")
    .map(word => (word ? word[0].toUpperCase() + word.slice(1) : ""))
    .join(" ");

  resultDiv.innerText = titleCased;
}

// 7. Reverse the characters in a string manually (without built-in reverse() function)
function reverseCharacters() {
  const str = inputPara.value;
  if (str === "") {
    resultDiv.innerText = "Please enter a string first";
    return;
  }

  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }

  resultDiv.innerText = reversed;
}

// 8. Count the number of occurrences of a specific character in a string
function countCharacterOccurrence() {
  const str = inputPara.value;
  if (str === "") {
    resultDiv.innerText = "Please enter a string first";
    return;
  }

  const targetChar = prompt("Enter the single character you want to count:");
  if (targetChar === null || targetChar === "") {
    resultDiv.innerText = "Character count cancelled";
    return;
  }

  const charToFind = targetChar[0];
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === charToFind) {
      count++;
    }
  }

  resultDiv.innerText = `'${charToFind}' appears ${count} time(s)`;
}

// 9. Remove all non-alphanumeric characters from a string
function removeNonAlphanumeric() {
  const str = inputPara.value;
  if (str === "") {
    resultDiv.innerText = "Please enter a string first";
    return;
  }

  const cleaned = str.replace(/[^a-zA-Z0-9]/g, "");
  resultDiv.innerText = cleaned || "(No alphanumeric characters found)";
}

// 10. Check if a string starts and ends with the same character
function checkStartEndSame() {
  const str = inputPara.value.trim();
  if (str === "") {
    resultDiv.innerText = "Please enter a string first";
    return;
  }

  const firstChar = str[0];
  const lastChar = str[str.length - 1];

  if (firstChar.toLowerCase() === lastChar.toLowerCase()) {
    resultDiv.innerText = `Yes! Starts and ends with '${firstChar}'`;
  } else {
    resultDiv.innerText = `No! Starts with '${firstChar}' and ends with '${lastChar}'`;
  }
}

// 11. Convert given string to capitalize (First letter uppercase, rest lowercase)
function toCapitalize() {
  const str = inputPara.value.trim();
  if (str === "") {
    resultDiv.innerText = "Please enter a string first";
    return;
  }

  const capitalized = str[0].toUpperCase() + str.slice(1).toLowerCase();
  resultDiv.innerText = capitalized;
}

// 12. Convert given string to lower case
function toSmallCase() {
  const str = inputPara.value;
  if (str === "") {
    resultDiv.innerText = "Please enter a string first";
    return;
  }

  resultDiv.innerText = str.toLowerCase();
}

// --- Extra Operations from Your Teacher's Earlier Slides ---

function countConsonants() {
  const str = inputPara.value.toLowerCase();
  const vowels = "aeiou";
  let count = 0;

  for (let i = 0; i < str.length; i++) {
    if (str[i] >= "a" && str[i] <= "z" && !vowels.includes(str[i])) {
      count++;
    }
  }

  resultDiv.innerText = `Total Consonants: ${count}`;
}

function countSpaces() {
  const str = inputPara.value;
  let count = 0;

  for (let i = 0; i < str.length; i++) {
    if (str[i] === " ") {
      count++;
    }
  }

  resultDiv.innerText = `Total Spaces: ${count}`;
}

function countLines() {
  const str = inputPara.value;
  if (str === "") {
    resultDiv.innerText = "Total Lines: 0";
    return;
  }

  const lines = str.split("\n").length;
  resultDiv.innerText = `Total Lines: ${lines}`;
}

function sortWords() {
  const str = inputPara.value.trim();
  if (str === "") {
    resultDiv.innerText = "Please enter a string first";
    return;
  }

  const sorted = str
    .split(/\s+/)
    .sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()))
    .join(" ");

  resultDiv.innerText = sorted;
}
