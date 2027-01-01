# BrowserView · PlanetBintang

BrowserView is the integrated workspace entry point for the ten operational windows:
AI Workspace, Browser, Terminal, Code Editor, File Manager, Database, API Console,
Task Monitor, Computer View, and Settings.

## Files
- `index.html` — accessible workspace shell and ten window surfaces.
- `browser-view.css` — responsive white/blue desktop and mobile layout.
- `browser-view.js` — window manager, virtual keyboard, local file store,
  IndexedDB records, HTTP request console, shell command set, task log,
  editor, and explicit screen-sharing controls.
- `manifest.webmanifest` — installable web app metadata.

## Run
Open `index.html` through GitHub Pages or a local static web server.
Some browser APIs (screen capture, clipboard, and file access) require HTTPS
or localhost and explicit user permission.

## Runtime boundaries
The terminal is a safe in-page command set, not an operating-system shell.
The browser opens external pages in a new browser tab because many websites
block iframe embedding. Computer View uses the browser's screen-sharing API;
remote mouse/keyboard control requires a separately authorized remote runtime.
The AI chat records local instructions but does not claim a live model connection.
The API Console is subject to CORS, authentication, and network policies.

## Storage
- File Manager: browser localStorage.
- Database: IndexedDB database `BrowserViewDB`, object store `records`.
- Editor: saves files into the BrowserView local file store.

No existing PlanetBintang files are replaced by this addition.
