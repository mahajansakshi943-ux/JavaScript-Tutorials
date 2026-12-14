// Array to store tasks dynamically
let tasks = [];

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const taskList = document.getElementById("taskList");

// Render tasks from the array to the webpage
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task-item";

    const span = document.createElement("span");
    span.textContent = task;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = () => deleteTask(index);

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

// Add a task to the array
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  tasks.push(taskText);
  taskInput.value = "";
  taskInput.focus();
  renderTasks();
}

// Remove a single task by index
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// Clear all tasks from the array
function clearAllTasks() {
  tasks = [];
  renderTasks();
}

// Event listeners
addBtn.addEventListener("click", addTask);
clearBtn.addEventListener("click", clearAllTasks);

// Allow pressing Enter to add a task
taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});
