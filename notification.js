async function enableNotifications() {
  if (!("Notification" in window)) {
    alert("This browser does not support notifications.");
    return false;
  }
  const permission = await Notification.requestPermission();
  if (permission === "granted") {
    new Notification("Notifications enabled", { body: "You'll receive task reminders from this demo." });
    return true;
  }
  alert("Notification permission was not granted.");
  return false;
}

function notifyTaskAdded(taskTitle) {
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification("Task saved", { body: taskTitle });
  }
}
