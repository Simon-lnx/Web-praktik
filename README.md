# TeamFlow prototype

A small client-side team task workspace built with plain HTML, CSS and JavaScript.

## Run

1. Extract `teamflow-prototype.zip`.
2. Open `teamflow/index.html` in a modern browser.
3. For the most reliable local development experience, open the `teamflow` folder in VS Code and run `index.html` with a local server extension such as Live Server.

No package installation or build step is required.

## Included

- Kanban board with four statuses and drag-and-drop between columns
- Create, edit and delete tasks
- Assign team members, projects, priorities, labels and due dates
- Search and filters by assignee and project
- Board and list views
- Team page and simple progress overview
- LocalStorage persistence
- JSON export and demo data reset

## Important limitation

This is a front-end prototype. LocalStorage is local to one browser profile on one device. It does not provide accounts, live multi-user sync, remote permissions, notifications or a shared database. Those require a backend and authentication in a later version.
