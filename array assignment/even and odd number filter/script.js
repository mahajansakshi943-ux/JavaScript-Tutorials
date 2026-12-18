// Arrays to manage numbers dynamically
let originalNumbers = [];
let evenNumbers = [];
let oddNumbers = [];

const numberInput = document.getElementById("numberInput");
const errorMsg = document.getElementById("errorMsg");

const addBtn = document.getElementById("addBtn");
const evenBtn = document.getElementById("evenBtn");
const oddBtn = document.getElementById("oddBtn");
const clearBtn = document.getElementById("clearBtn");

const originalList = document.getElementById("originalList");
const evenList = document.getElementById("evenList");
const oddList = document.getElementById("oddList");

// Helper to render circular pills inside a container
function renderPills(container, arr) {
  container.innerHTML = "";
  arr.forEach((num) => {
    const pill = document.createElement("span");
    pill.className = "num-pill";
    pill.textContent = num;
    container.appendChild(pill);
  });
}

// 1. Add whole number to Original Array
function addNumber() {
  const rawVal = numberInput.value.trim();
  const num = Number(rawVal);

  // Validate whole number (reject empty, NaN, or decimals like 34.6)
  if (rawVal === "" || isNaN(num) || !Number.isInteger(num)) {
    errorMsg.textContent = "Please enter a valid whole number.";
    return;
  }

  errorMsg.textContent = "";
  originalNumbers.push(num);
  renderPills(originalList, originalNumbers);

  numberInput.value = "";
  numberInput.focus();
}

// 2. Filter and display Even Numbers
function showEven() {
  evenNumbers = originalNumbers.filter((num) => num % 2 === 0);
  renderPills(evenList, evenNumbers);
}

// 3. Filter and display Odd Numbers
function showOdd() {
  oddNumbers = originalNumbers.filter((num) => Math.abs(num % 2) === 1);
  renderPills(oddList, oddNumbers);
}

// 4. Clear all arrays and displays
function clearAll() {
  originalNumbers = [];
  evenNumbers = [];
  oddNumbers = [];
  numberInput.value = "";
  errorMsg.textContent = "";

  renderPills(originalList, originalNumbers);
  renderPills(evenList, evenNumbers);
  renderPills(oddList, oddNumbers);
  numberInput.focus();
}

// Event Listeners
addBtn.addEventListener("click", addNumber);
evenBtn.addEventListener("click", showEven);
oddBtn.addEventListener("click", showOdd);
clearBtn.addEventListener("click", clearAll);

// Press Enter to quickly add a number
numberInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addNumber();
  }
});
