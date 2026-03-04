// ===== SELECT ELEMENTS =====
const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-task");
const taskList = document.getElementById("task-list");
const themeToggle = document.getElementById("theme-toggle");

// ===== ADD TASK FUNCTION =====
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") return;

  // create card
  const taskCard = document.createElement("div");
  taskCard.className =
    "bg-white dark:bg-gray-800 p-5 rounded-xl shadow-lg flex justify-between items-center";

  // text
  const taskTitle = document.createElement("h3");
  taskTitle.textContent = taskText;
  taskTitle.className = "font-semibold text-lg";

  // buttons container
  const actions = document.createElement("div");
  actions.className = "flex gap-2";

  // complete button
  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✓";
  completeBtn.className =
    "bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg";

  // delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "✕";
  deleteBtn.className =
    "bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg";

  // ===== COMPLETE TASK =====
  completeBtn.addEventListener("click", () => {
    taskTitle.classList.toggle("line-through");
    taskTitle.classList.toggle("opacity-50");
  });

  // ===== DELETE TASK =====
  deleteBtn.addEventListener("click", () => {
    taskCard.remove();
  });

  // append
  actions.appendChild(completeBtn);
  actions.appendChild(deleteBtn);
  taskCard.appendChild(taskTitle);
  taskCard.appendChild(actions);
  taskList.appendChild(taskCard);

  taskInput.value = "";
}

// ===== ADD TASK EVENTS =====
addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") addTask();
});

// ===== DARK MODE =====
themeToggle.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
});
