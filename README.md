# Offline-First Task Manager

A small Progressive Web App (PWA) demonstrating:

- **Offline-first storage:** tasks are saved in IndexedDB on the device.
- **Notifications:** browser notifications after permission is granted.
- **Background synchronization:** queues task changes and registers the Background Sync API when supported.
- **Offline app shell:** a Service Worker caches the app files so the interface can load offline.

## Run locally

Service Workers and Notifications require a secure context. `localhost` is treated as secure.

1. Extract this folder.
2. Open a terminal in this folder.
3. Run a local server, for example:

   ```bash
   python -m http.server 8000
   ```

4. Open `http://localhost:8000` in Chrome or Edge.
5. Add tasks, enable notifications, then switch the browser to offline mode in Developer Tools to test local storage.

## Upload to GitHub

1. Create a new repository on GitHub, for example `offline-first-application`.
2. Upload the contents of this folder, or run:

   ```bash
   git init
   git add .
   git commit -m "Add offline-first task manager"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/offline-first-application.git
   git push -u origin main
   ```

## Important implementation note

This is a front-end demonstration. Tasks persist locally in IndexedDB. The Background Sync handler wakes the Service Worker and notifies open app tabs, while the demo's manual/online sync marks queued local changes as processed. To synchronize data between different devices or users, add a backend API and replace the demo section in `sync.js` with authenticated network requests.

Background Sync support varies by browser. If unavailable, the app keeps changes locally and syncs when the user opens the app and presses **Sync now** or returns online.
