const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const emptyMessage = document.getElementById("emptyMessage");
const statusMessage = document.getElementById("status");

async function apiRequest(url, options = {}) {
  const response = await fetch(url, {
    headers: {"Content-Type": "application/json"},
    ...options
  });
  const result = response.status === 204 ? null : await response.json();
  if (!response.ok) throw new Error(result?.error || "Something went wrong.");
  return result;
}

function renderTasks(tasks) {
  taskList.innerHTML = "";
  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = `task-item ${task.completed ? "completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark ${task.title} as complete`);
    checkbox.addEventListener("change", async () => {
      try {
        await apiRequest(`/api/tasks/${task.id}`, {
          method: "PATCH",
          body: JSON.stringify({completed: checkbox.checked})
        });
        await refreshTasks();
      } catch (error) { showStatus(error.message); }
    });

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", async () => {
      const updatedTitle = prompt("Update task:", task.title);
      if (updatedTitle === null) return;
      try {
        await apiRequest(`/api/tasks/${task.id}`, {
          method: "PATCH",
          body: JSON.stringify({title: updatedTitle})
        });
        await refreshTasks();
        showStatus("Task updated.");
      } catch (error) { showStatus(error.message); }
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete";
    deleteButton.addEventListener("click", async () => {
      if (!confirm("Delete this task?")) return;
      try {
        await apiRequest(`/api/tasks/${task.id}`, {method: "DELETE"});
        await refreshTasks();
        showStatus("Task deleted.");
      } catch (error) { showStatus(error.message); }
    });

    actions.append(editButton, deleteButton);
    item.append(checkbox, title, actions);
    taskList.appendChild(item);
  });

  taskCount.textContent = `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;
  emptyMessage.hidden = tasks.length > 0;
}

async function refreshTasks() {
  const tasks = await apiRequest("/api/tasks");
  renderTasks(tasks);
}

function showStatus(message) {
  statusMessage.textContent = message;
}

taskForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const title = taskInput.value.trim();
  if (!title) return;
  try {
    await apiRequest("/api/tasks", {
      method: "POST",
      body: JSON.stringify({title})
    });
    taskInput.value = "";
    await refreshTasks();
    showStatus("Task added.");
    taskInput.focus();
  } catch (error) { showStatus(error.message); }
});

refreshTasks().catch((error) => showStatus(error.message));
