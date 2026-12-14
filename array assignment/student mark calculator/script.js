// Array to store student marks
let marks = [];

const markInput = document.getElementById("markInput");
const addBtn = document.getElementById("addBtn");
const calcBtn = document.getElementById("calcBtn");
const resetBtn = document.getElementById("resetBtn");

const marksPreview = document.getElementById("marksPreview");
const totalMarksEl = document.getElementById("totalMarks");
const averageMarksEl = document.getElementById("averageMarks");
const highestMarkEl = document.getElementById("highestMark");
const lowestMarkEl = document.getElementById("lowestMark");

// 1. Add a mark to the array
function addMark() {
  const value = markInput.value.trim();
  if (value === "" || isNaN(value)) return;

  const mark = Number(value);
  marks.push(mark);

  markInput.value = "";
  markInput.focus();
  marksPreview.textContent = `Added Marks: [${marks.join(", ")}]`;
}

// 2. Calculate Total, Average, Highest, and Lowest marks
function calculateMarks() {
  if (marks.length === 0) {
    marksPreview.textContent = "Please add at least one mark first.";
    return;
  }

  let total = 0;
  let highest = marks[0];
  let lowest = marks[0];

  for (let i = 0; i < marks.length; i++) {
    total += marks[i];
    if (marks[i] > highest) highest = marks[i];
    if (marks[i] < lowest) lowest = marks[i];
  }

  const average = (total / marks.length).toFixed(2);

  totalMarksEl.textContent = `Total Marks: ${total}`;
  averageMarksEl.textContent = `Average Marks: ${average}`;
  highestMarkEl.textContent = `Highest Mark: ${highest}`;
  lowestMarkEl.textContent = `Lowest Mark: ${lowest}`;
}

// 3. Reset array, input, and displayed results
function resetAll() {
  marks = [];
  markInput.value = "";
  marksPreview.textContent = "";
  totalMarksEl.textContent = "";
  averageMarksEl.textContent = "";
  highestMarkEl.textContent = "";
  lowestMarkEl.textContent = "";
  markInput.focus();
}

// Event Listeners
addBtn.addEventListener("click", addMark);
calcBtn.addEventListener("click", calculateMarks);
resetBtn.addEventListener("click", resetAll);

// Press Enter to quickly add a mark
markInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addMark();
  }
});
