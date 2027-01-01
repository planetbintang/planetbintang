# PlanetBintang Live Code

Integrated browser-first development workspace for `planetbintang/.L`, branch `io`.

Published target: https://planetbintang.github.io/.L/livecode/

## Included in this release
- Twenty workspace areas: Dashboard, Live Code Editor, File Explorer, Documentation, HTML Studio, CSS Studio, JavaScript Studio, REIC Studio, Framework Manager, Terminal, Runtime Manager, Compiler Manager, Debugger, API Studio, Backend Studio, Database Studio, Preview Studio, Git Manager, Build Manager, and Deployment Manager.
- Multi-file browser workspace with file creation, opening, deletion, local autosave, keyboard shortcuts, and a native code editor.
- Sandboxed HTML/CSS/JavaScript preview, basic validation, restricted browser terminal, and simple GET API tester.
- Responsive white-blue PlanetBintang UI.
- Runtime and backend API security contracts.
- Five-minute scheduled Pages availability check.

## Runtime and security boundaries
This is a static GitHub Pages release. HTML/CSS/JavaScript preview runs in a sandboxed iframe. The browser terminal is limited to workspace commands; it is not a server shell. Node.js/Python server execution, production database access, REIC runtime, secure GitHub commits, and privileged deployment require a separately hosted authenticated backend and isolated workers. GitHub credentials are not stored in frontend code.

The five-minute scheduled workflow checks availability; it does not force a new Pages deployment. GitHub Pages publishes changes according to the repository's configured Pages source.

Workspace edits in this release are stored in the current browser's localStorage and are not automatically committed to GitHub.
