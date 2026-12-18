const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const connection = document.getElementById("connection");
const syncMessage = document.getElementById("sync-message");

function updateConnection() {
  const online = navigator.onLine;
  connection.textContent = online ? "● Online" : "● Offline";
  connection.classList.toggle("offline", !online);
}
function makeId() {
  return (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`);
}

async function renderTasks() {
  const tasks = await getAllTasks();
  list.innerHTML = "";
  emptyState.hidden = tasks.length > 0;
  for (const task of tasks) {
    const li = document.createElement("li");
    li.className = `task${task.completed ? " done" : ""}`;
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark ${task.title} complete`);
    checkbox.addEventListener("change", async () => {
      task.completed = checkbox.checked;
      task.pendingSync = true;
      task.updatedAt = Date.now();
      await saveTask(task);
      await renderTasks();
      syncMessage.textContent = await requestBackgroundSync();
    });
    const title = document.createElement("span");
    title.textContent = task.title;
    const remove = document.createElement("button");
    remove.className = "delete";
    remove.textContent = "Delete";
    remove.addEventListener("click", async () => {
      await removeTask(task.id);
      await renderTasks();
    });
    li.append(checkbox, title, remove);
    list.append(li);
  }
}

form.addEventListener("submit", async event => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  const task = { id: makeId(), title, completed: false, pendingSync: true, updatedAt: Date.now() };
  await saveTask(task);
  input.value = "";
  await renderTasks();
  notifyTaskAdded(title);
  syncMessage.textContent = await requestBackgroundSync();
  if (navigator.onLine) {
    const result = await syncPendingTasks();
    syncMessage.textContent = result.message;
    await renderTasks();
  }
});

document.getElementById("notify-button").addEventListener("click", enableNotifications);
document.getElementById("sync-button").addEventListener("click", async () => {
  syncMessage.textContent = "Synchronizing…";
  const result = await syncPendingTasks();
  syncMessage.textContent = result.message;
  await renderTasks();
});
window.addEventListener("online", async () => {
  updateConnection();
  const result = await syncPendingTasks();
  syncMessage.textContent = result.message;
  await renderTasks();
});
window.addEventListener("offline", updateConnection);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .catch(error => console.error("Service Worker registration failed:", error));
  });
}
updateConnection();
renderTasks().catch(console.error);
