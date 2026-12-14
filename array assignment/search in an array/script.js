// Predefined array of names (cars matching your screenshot)
const items = ["Audi", "BMW", "Mercedes", "Honda", "Toyota", "Hyundai"];

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const arrayDisplay = document.getElementById("arrayDisplay");
const resultMessage = document.getElementById("resultMessage");

// Display the predefined array on load and highlight matched index if found
function renderArray(matchedIndex = -1) {
  arrayDisplay.innerHTML = "";

  items.forEach((item, index) => {
    const span = document.createElement("span");
    span.className = "array-item";
    if (index === matchedIndex) {
      span.classList.add("highlight");
    }
    span.textContent = item;
    arrayDisplay.appendChild(span);
  });
}

// Search through the array based on user input (case-insensitive)
function searchArray() {
  const query = searchInput.value.trim();

  if (query === "") {
    renderArray(-1);
    resultMessage.textContent = "Please enter a value to search";
    return;
  }

  const foundIndex = items.findIndex(
    (item) => item.toLowerCase() === query.toLowerCase()
  );

  if (foundIndex !== -1) {
    renderArray(foundIndex);
    resultMessage.textContent = items[foundIndex];
  } else {
    renderArray(-1);
    resultMessage.textContent = "No matches found";
  }
}

// Initial render
renderArray();

// Event listeners
searchBtn.addEventListener("click", searchArray);

// Allow pressing Enter to trigger search
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchArray();
  }
});
