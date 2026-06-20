# Productivity Dashboard App

This web application is based on the two supplied diagrams:

- The ERD becomes the backend data model: users, projects, tasks, notifications, activities, and AI suggestions.
- The UI diagram becomes the frontend dashboard: glass top bar, sidebar, metrics, project progress, task distribution, activity timeline, notifications, and AI suggestion panels.

## Run

```bash
npm start
```

Open:

```text
http://localhost:3000
```

## Backend API

- `GET /api/summary`
- `GET /api/users`
- `GET /api/projects`
- `POST /api/projects`
- `GET /api/tasks`
- `POST /api/tasks`
- `PATCH /api/tasks/:id/status`
- `GET /api/activities`
- `GET /api/notifications`
- `PATCH /api/notifications/read-all`
- `GET /api/ai-suggestions`

## Files

- `server.js` serves the REST API and frontend.
- `data/db.json` stores demo data and runtime changes.
- `public/index.html` contains the dashboard structure.
- `public/styles.css` contains the responsive glassmorphism UI.
- `public/app.js` connects the frontend to the backend APIs.
