const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load saved tasks
window.addEventListener("DOMContentLoaded", loadTasks);

// Add new task
addBtn.addEventListener("click", () => {
  const task = taskInput.value.trim();
  if (!task) return alert("Enter a task!");
  
  addTask(task);
  taskInput.value = "";
  saveTasks();
});

// Add task to list
function addTask(task) {
  const li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between align-items-center";
  li.innerHTML = `
    <span>${task}</span>
    <button class="btn btn-danger btn-sm">Delete</button>
  `;

  li.querySelector("button").addEventListener("click", () => {
    li.remove();
    saveTasks();
  });

  taskList.appendChild(li);
}

// Save tasks to localStorage
function saveTasks() {
  const tasks = Array.from(taskList.querySelectorAll("li span")).map(span => span.textContent);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
  const saved = JSON.parse(localStorage.getItem("tasks")) || [];
  saved.forEach(addTask);
}
