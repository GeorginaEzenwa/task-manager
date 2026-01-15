 let tasks = [];
let currentFilter = "all";

/* Theme change */
document.querySelectorAll(".color").forEach((color) => {
  const circle = color.querySelector("span");
  circle.style.background = color.dataset.color;

  color.addEventListener("click", () => {
    document.documentElement.style.setProperty(
      "--main-color",
      color.dataset.color
    );

    document
      .querySelectorAll(".color")
      .forEach((c) => c.classList.remove("active"));
    color.classList.add("active");
  });
});

/* Add task */
function addTask() {
  const name = document.getElementById("taskName").value;
  const deadline = document.getElementById("deadline").value;
  const start = document.getElementById("startTime").value;
  const end = document.getElementById("endTime").value;
  const priority = document.querySelector("input[name='priority']:checked");

  if (!name || !priority) {
    alert("Task name and priority are required!");
    return;
  }

  tasks.push({
    name,
    deadline,
    start,
    end,
    priority: priority.value,
    completed: false,
  });

  displayTasks();

  // Reset inputs
  document.getElementById("taskName").value = "";
  document.getElementById("deadline").value = "";
  document.getElementById("startTime").value = "";
  document.getElementById("endTime").value = "";
  document
    .querySelectorAll("input[name='priority']")
    .forEach((r) => (r.checked = false));
}

/* Display tasks */
function displayTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  let filtered = tasks;

  if (currentFilter === "completed") {
    filtered = tasks.filter((t) => t.completed);
  } else if (currentFilter === "pending") {
    filtered = tasks.filter((t) => !t.completed);
  }

  if (filtered.length === 0) {
    list.innerHTML = '<li class="empty">No tasks to show.</li>';
    return;
  }

  filtered.forEach((task) => {
    const li = document.createElement("li");
    li.innerHTML = `
            <strong>${task.name}</strong><br>
            ${task.deadline || ""} ${task.start || ""} - ${task.end || ""}<br>
            Priority: ${task.priority}
          `;

    if (task.completed) li.classList.add("completed");

    li.onclick = () => {
      task.completed = !task.completed;
      li.classList.toggle("completed");
    };

    list.appendChild(li);
  });
}

/* Filter */
function filterTasks(type) {
  currentFilter = type;
  displayTasks();
}

/* Search */
function searchTask() {
  const value = document.querySelector(".search").value.toLowerCase();
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  const results = tasks.filter((t) => t.name.toLowerCase().includes(value));

  if (results.length === 0) {
    list.innerHTML = '<li class="empty">No tasks to show.</li>';
    return;
  }

  results.forEach((task) => {
    const li = document.createElement("li");
    li.innerHTML = `
            <strong>${task.name}</strong><br>
            ${task.deadline || ""} ${task.start || ""} - ${task.end || ""}<br>
            Priority: ${task.priority}
          `;
    if (task.completed) li.classList.add("completed");

    li.onclick = () => {
      task.completed = !task.completed;
      li.classList.toggle("completed");
    };

    list.appendChild(li);
  });
}
