// Array to store entered names
let names = [];

const nameInput = document.getElementById("nameInput");
const addBtn = document.getElementById("addBtn");
const sortBtn = document.getElementById("sortBtn");
const resetBtn = document.getElementById("resetBtn");
const displayBox = document.getElementById("displayBox");

// Render the array as a comma-separated list matching the screenshot
function renderNames() {
  displayBox.textContent = names.join(", ");
}

// 1. Add Name to the array
function addName() {
  const name = nameInput.value.trim();
  if (name === "") return;

  names.push(name);
  nameInput.value = "";
  nameInput.focus();
  renderNames();
}

// 2. Sort Names Alphabetically (case-insensitive)
function sortNames() {
  if (names.length === 0) return;

  names.sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
  renderNames();
}

// 3. Reset array and clear display
function resetAll() {
  names = [];
  nameInput.value = "";
  renderNames();
  nameInput.focus();
}

// Event Listeners
addBtn.addEventListener("click", addName);
sortBtn.addEventListener("click", sortNames);
resetBtn.addEventListener("click", resetAll);

// Allow pressing Enter to add a name
nameInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addName();
  }
});
