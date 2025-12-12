const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

document.addEventListener("DOMContentLoaded", loadTasks);
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => e.key === "Enter" && addTask());

// Add Task
function addTask() {
  let text = taskInput.value.trim();
  if (!text) return;

  createTask(text);
  saveTask(text);

  taskInput.value = "";
}

// Create UI Task Item
function createTask(text) {
  const li = document.createElement("li");
  li.className = "list-group-item";

  li.innerHTML = `
        <span class="task-text">${text}</span>
        <span class="delete-btn">×</span>
    `;

  // mark completed
  li.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) return;
    li.classList.toggle("completed");
  });

  // delete task
  li.querySelector(".delete-btn").addEventListener("click", () => {
    li.remove();
    deleteTask(text);
  });

  taskList.appendChild(li);
}

// Save to LocalStorage
function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Remove from LocalStorage
function deleteTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter((t) => t !== task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load saved tasks
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach((t) => createTask(t));
}
