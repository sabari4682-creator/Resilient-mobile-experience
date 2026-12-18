// Queues local changes and asks the Service Worker to sync when supported.
// This demo has no server endpoint; successful "sync" marks local changes as processed.
async function requestBackgroundSync() {
  if ("serviceWorker" in navigator) {
    const registration = await navigator.serviceWorker.ready;
    if ("sync" in registration) {
      try {
        await registration.sync.register("sync-tasks");
        return "Background sync registered. Pending changes will be processed when the browser allows it.";
      } catch (error) {
        console.warn("Background Sync registration failed:", error);
      }
    }
  }
  return "Background Sync is unavailable here. Changes remain saved locally; use Sync now when online.";
}

async function syncPendingTasks() {
  if (!navigator.onLine) {
    return { message: "You're offline. Changes are safely stored on this device.", count: 0 };
  }
  const tasks = await getAllTasks();
  const pending = tasks.filter(task => task.pendingSync);
  if (!pending.length) return { message: "Everything is up to date.", count: 0 };

  // Replace this section with fetch('/api/tasks/sync', ...) when a backend is added.
  for (const task of pending) {
    task.pendingSync = false;
    await saveTask(task);
  }
  return { message: `${pending.length} task(s) synchronized locally. Connect an API to sync with a remote server.`, count: pending.length };
}
