/* ---------- GREETING ---------- */
const heading = document.querySelector("#morning");

function getUsername() {
  let name = localStorage.getItem("username");
  if (!name) {
    name = prompt("Enter Your Name");
    if (name) localStorage.setItem("username", name);
  }
  return name;
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  if (hour < 21) return "Good Evening";
  return "Welcome";
}

const username = getUsername();
heading.innerText = username
  ? `${getGreeting()} ${username}`
  : getGreeting();

/* ---------- ELEMENTS ---------- */
const newTaskBtn = document.querySelector("#newTaskBtn");
const cancelBtn = document.querySelector("#cancelBtn");
const addTaskDiv = document.querySelector("#addTask");
const addBtn = document.querySelector("#addBtn");
const userInp = document.querySelector("#userInp");
const taskDiv = document.querySelector("#task");
const filterSelect = document.querySelector("#dropDown");

/* ---------- INITIAL STATE ---------- */
addBtn.disabled = true;

/* ---------- UI CONTROLS ---------- */
newTaskBtn.addEventListener("click", () => {
  addTaskDiv.classList.add("show");
  userInp.focus();
});

cancelBtn.addEventListener("click", resetInput);

userInp.addEventListener("input", () => {
  addBtn.disabled = !userInp.value.trim();
});

/* ---------- ADD TASK ---------- */
addBtn.addEventListener("click", () => {
  const text = userInp.value.trim();
  if (!text) return;

  removeEmptyMessage();

  const taskItem = createTask(text);
  taskDiv.prepend(taskItem); // new task upar

  resetInput();
  applyFilter(); // 🔥 current filter apply
});

/* ---------- TASK ACTIONS (checkbox + delete) ---------- */
taskDiv.addEventListener("click", (e) => {
  const taskItem = e.target.closest(".task-item");
  if (!taskItem) return;

  // delete
  if (e.target.classList.contains("delete")) {
    taskItem.remove();
    showEmptyMessageIfNeeded();
    return;
  }

  // checkbox toggle
  if (e.target.type === "checkbox") {
    taskItem.classList.toggle("completed");

    // completed neeche, pending upar
    if (e.target.checked) {
      taskDiv.append(taskItem);
    } else {
      taskDiv.prepend(taskItem);
    }

    applyFilter();
  }
});

/* ---------- ADD TASK ON ENTER ---------- */
userInp.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && !addBtn.disabled) {
    addBtn.click(); // trigger add button
  }
});


/* ---------- FILTER (ALL / PENDING / COMPLETE) ---------- */
filterSelect.addEventListener("change", applyFilter);

function applyFilter() {
  const value = filterSelect.value;
  const tasks = taskDiv.querySelectorAll(".task-item");

  tasks.forEach(task => {
    const completed = task.classList.contains("completed");

    if (value === "all") {
      task.style.display = "grid";
    } else if (value === "pending") {
      task.style.display = completed ? "none" : "grid";
    } else if (value === "complete") {
      task.style.display = completed ? "grid" : "none";
    }
  });
}

/* ---------- FUNCTIONS ---------- */
function createTask(text) {
  const div = document.createElement("div");
  div.className = "task-item";

  div.innerHTML = `
    <input type="checkbox">
    <span class="task-text">${text}</span>
    <button class="delete">🗑</button>
  `;

  return div;
}

function resetInput() {
  userInp.value = "";
  addBtn.disabled = true;
  addTaskDiv.classList.remove("show");
}

function removeEmptyMessage() {
  const p = taskDiv.querySelector("p");
  if (p) p.remove();
}

function showEmptyMessageIfNeeded() {
  if (taskDiv.children.length === 0) {
    taskDiv.innerHTML = "<p>no task for now</p>";
  }
}
